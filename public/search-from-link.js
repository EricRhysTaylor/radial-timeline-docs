// A link like https://docs.radialtimeline.com/?search=beats opens the search
// box with "beats" typed in, so another site can send a reader straight to
// results. The Community help page (community.radialtimeline.com/help) has a
// "Search the Guide" box that links here.
//
// Starlight loads its Pagefind search box after the page settles, so this
// waits for the box, opens the search dialog and types the words. It then
// drops ?search= from the address, so a reload or a shared link to the page
// the reader lands on does not reopen the search.
(() => {
	const url = new URL(window.location.href);
	const query = (url.searchParams.get('search') || '').trim().slice(0, 200);
	if (!query) return;

	const giveUpAt = Date.now() + 10000;
	const tryOpen = () => {
		const input = document.querySelector('#starlight__search .pagefind-ui__search-input');
		const openButton = document.querySelector('button[data-open-modal]');
		if (input instanceof HTMLInputElement && openButton instanceof HTMLButtonElement && !openButton.disabled) {
			openButton.click();
			input.value = query;
			input.dispatchEvent(new Event('input', { bubbles: true }));
			url.searchParams.delete('search');
			window.history.replaceState(window.history.state, '', url.pathname + url.search + url.hash);
			return;
		}
		if (Date.now() < giveUpAt) window.setTimeout(tryOpen, 100);
	};
	tryOpen();
})();
