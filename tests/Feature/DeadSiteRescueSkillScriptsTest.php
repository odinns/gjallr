<?php

declare(strict_types=1);

use Illuminate\Support\Facades\File;

function runRescueScript(string $script, array $arguments): array
{
    $command = array_merge(
        ['node', base_path("skills/dead-site-rescue/scripts/{$script}")],
        $arguments,
    );

    $escaped = implode(' ', array_map('escapeshellarg', $command));
    exec($escaped, $output, $exitCode);

    expect($exitCode)->toBe(0, implode(PHP_EOL, $output));

    return $output;
}

it('inventories source material and flags suspicious code without executing it', function (): void {
    $out = storage_path('framework/testing/dead-site-rescue/source-inventory.json');
    File::ensureDirectoryExists(dirname($out));

    runRescueScript('source_inventory.mjs', [
        '--root', base_path('tests/Fixtures/dead-site-rescue/suspicious'),
        '--out', $out,
    ]);

    $payload = json_decode(File::get($out), true, 512, JSON_THROW_ON_ERROR);

    expect($payload['counts']['suspicious_findings'])->toBeGreaterThanOrEqual(2)
        ->and(collect($payload['suspicious'])->pluck('path'))->toContain('uploads/shell.php');
});

it('extracts html material, sql inventory, visual tokens, and a static report', function (): void {
    $base = storage_path('framework/testing/dead-site-rescue');
    $materialOut = "{$base}/material.json";
    $sqlOut = "{$base}/sql.json";
    $tokensOut = "{$base}/tokens.json";
    $reportOut = "{$base}/report";

    File::deleteDirectory($reportOut);
    File::ensureDirectoryExists($base);

    runRescueScript('extract_material.mjs', [
        '--root', base_path('tests/Fixtures/dead-site-rescue/static-site'),
        '--out', $materialOut,
    ]);

    runRescueScript('sql_inventory.mjs', [
        '--dump', base_path('tests/Fixtures/dead-site-rescue/custom-php/site.sql'),
        '--out', $sqlOut,
    ]);

    runRescueScript('extract_css_tokens.mjs', [
        '--root', base_path('tests/Fixtures/dead-site-rescue/static-site'),
        '--out', $tokensOut,
    ]);

    runRescueScript('build_static_report.mjs', [
        '--dossier', base_path('tests/Fixtures/dead-site-rescue/reports/dossier.json'),
        '--out', $reportOut,
    ]);

    $material = json_decode(File::get($materialOut), true, 512, JSON_THROW_ON_ERROR);
    $sql = json_decode(File::get($sqlOut), true, 512, JSON_THROW_ON_ERROR);
    $tokens = json_decode(File::get($tokensOut), true, 512, JSON_THROW_ON_ERROR);
    $report = File::get("{$reportOut}/index.html");

    expect($material['pages'][0]['title'])->toBe('Old Bakery')
        ->and($material['pages'][0]['headings'])->toContain(['level' => 1, 'text' => 'Old Bakery'])
        ->and($material['pages'][0]['images'][0]['src'])->toBe('assets/bread.jpg')
        ->and($material['pages'][0]['tables'])->not->toBeEmpty()
        ->and($sql['dumps'][0]['content_like_tables'])->toContain('giveaway_pages')
        ->and(collect($tokens['colors'])->pluck('value'))->toContain('#8a3b12')
        ->and($report)->toContain('Gjallr Rescue Report')
        ->and($report)->toContain('Old Bakery')
        ->and($report)->not->toContain('old-site.js');
});
