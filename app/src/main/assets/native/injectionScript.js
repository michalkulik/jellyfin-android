(() => {
    const cacheBust = Date.now();
    const scripts = [
        `/native/nativeshell.js?v=${cacheBust}`,
        `/native/EventEmitter.js?v=${cacheBust}`,
        document.currentScript.src.concat('?deferred=true&ts=', cacheBust)
    ];
    for (const script of scripts) {
        const scriptElement = document.createElement('script');
        scriptElement.src = script;
        scriptElement.charset = 'utf-8';
        scriptElement.setAttribute('defer', '');
        document.body.appendChild(scriptElement);
    }
    document.currentScript.remove();
})();
