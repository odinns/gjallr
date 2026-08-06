<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>{{ $pageData['page']['seo_title'] ?? $pageData['page']['title'] ?? $site->name ?? 'Gjallr' }}</title>
    @if(! empty($pageData['page']['seo_description'] ?? null))
        <meta name="description" content="{{ $pageData['page']['seo_description'] }}">
    @endif
    <link rel="stylesheet" href="{{ asset('css/rescue-runtime.css') }}">
</head>
<body>
    <div class="shell">
        <header class="masthead">
            <h1 class="site-title"><a href="/">{{ $site->name ?? 'Gjallr rescue' }}</a></h1>
            <p class="site-subtitle">
                Rescued from WordPress.
                Theme signal: {{ $site->active_theme ?? 'unknown' }}.
            </p>
        </header>

        <div class="layout">
            <aside class="sidebar">
                <div class="card">
                    @forelse($menus as $menu)
                        <nav class="menu">
                            <h2>{{ $menu->name }}</h2>
                            <ul>
                                @foreach($menu->items->whereNull('parent_id')->filter(fn ($item) => $item->url !== null && ($item->contentItem === null || $item->contentItem->status === 'publish')) as $item)
                                    <li>
                                        <a href="{{ $item->url ?? '#' }}">{{ $item->label }}</a>
                                        @php($visibleChildren = $item->children->filter(fn ($child) => $child->url !== null && ($child->contentItem === null || $child->contentItem->status === 'publish')))
                                        @if($visibleChildren->isNotEmpty())
                                            <ul>
                                                @foreach($visibleChildren as $child)
                                                    <li><a href="{{ $child->url ?? '#' }}">{{ $child->label }}</a></li>
                                                @endforeach
                                            </ul>
                                        @endif
                                    </li>
                                @endforeach
                            </ul>
                        </nav>
                    @empty
                        <p class="meta">No menus imported yet.</p>
                    @endforelse
                </div>
            </aside>

            <main class="content">
                <div class="card">
                    @yield('content')
                </div>
            </main>
        </div>
    </div>
</body>
</html>
