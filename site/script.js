(() => {
  const root = document.documentElement;
  const splash = document.querySelector("[data-splash]");
  const home = document.querySelector("[data-home]");
  const initializeLink = document.querySelector("[data-initialize]");
  const splashStatus = document.querySelector("[data-splash-status]");
  const statusMessage = document.querySelector("[data-status-message]");
  const entranceSkip = document.querySelector('.skip-link[href="#home"]');
  const heroTitle = document.getElementById("hero-title");
  const header = document.querySelector("[data-site-header]");
  const navToggle = document.querySelector("[data-nav-toggle]");
  const navigation = document.querySelector("[data-navigation]");
  const currentYear = document.querySelector("[data-current-year]");

  if (!splash || !home || !initializeLink || !splashStatus || !statusMessage || !heroTitle) {
    return;
  }

  const storageKey = "blaine.environment.initialized";
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const parameters = new URLSearchParams(window.location.search);
  const forceIntro = parameters.get("intro") === "1";
  const directHome =
    parameters.get("home") === "1" ||
    (window.location.hash.length > 1 && window.location.hash !== "#top");
  const standardTiming = {
    withdrawal: 250,
    initializing: 750,
    complete: 1850,
    opening: 2250,
    finished: 2900,
  };
  const reducedTiming = {
    opening: 120,
    finished: 150,
  };
  const transitionTimers = [];
  let initializationStarted = false;
  let initializationFinished = false;

  const scheduleTransition = (callback, delay) => {
    const timer = window.setTimeout(callback, delay);
    transitionTimers.push(timer);
  };

  const clearTransitionTimers = () => {
    transitionTimers.forEach((timer) => window.clearTimeout(timer));
    transitionTimers.length = 0;
  };

  const readSessionState = () => {
    try {
      return window.sessionStorage.getItem(storageKey) === "true";
    } catch {
      return false;
    }
  };

  const writeSessionState = () => {
    try {
      window.sessionStorage.setItem(storageKey, "true");
    } catch {
      // The transition still works when browser storage is unavailable.
    }
  };

  const setHomepageAvailable = () => {
    home.inert = false;
    home.removeAttribute("aria-hidden");
    splash.setAttribute("aria-hidden", "true");

    if (entranceSkip) {
      entranceSkip.hidden = true;
    }
  };

  const setSplashActive = () => {
    splash.removeAttribute("aria-hidden");
    home.inert = true;
    home.setAttribute("aria-hidden", "true");

    if (entranceSkip) {
      entranceSkip.hidden = false;
    }

    root.classList.add("splash-active");
  };

  const restoreRequestedAnchor = () => {
    if (!window.location.hash) {
      return;
    }

    const target = document.getElementById(window.location.hash.slice(1));

    if (target) {
      window.requestAnimationFrame(() => {
        target.scrollIntoView({ block: "start" });
      });
    }
  };

  const completeInitialization = () => {
    if (initializationFinished) {
      return;
    }

    initializationFinished = true;
    clearTransitionTimers();
    setHomepageAvailable();
    root.classList.remove(
      "splash-active",
      "is-initializing",
      "initialization-withdrawing",
      "initialization-running",
      "initialization-complete",
      "environment-opening",
    );
    root.classList.add("environment-ready", "fresh-arrival");
    initializeLink.removeAttribute("aria-disabled");

    window.history.replaceState(null, "", `${window.location.pathname}#home`);
    document.getElementById("home").scrollIntoView({ block: "start" });
    heroTitle.focus({ preventScroll: true });

    scheduleTransition(() => {
      root.classList.remove("fresh-arrival");
    }, reducedMotion.matches ? 0 : 900);

    scheduleTransition(() => {
      root.classList.remove("transitioning-to-home");
    }, reducedMotion.matches ? 0 : 700);
  };

  const prepareHomepageOpening = () => {
    document.getElementById("home").scrollIntoView({ block: "start" });
    root.classList.add("environment-opening");
  };

  const beginInitialization = () => {
    if (initializationStarted || initializationFinished) {
      return;
    }

    initializationStarted = true;
    initializeLink.setAttribute("aria-disabled", "true");
    root.classList.add("is-initializing", "transitioning-to-home");
    statusMessage.textContent = "Initialization authorized.";
    writeSessionState();

    if (reducedMotion.matches) {
      scheduleTransition(prepareHomepageOpening, reducedTiming.opening);
      scheduleTransition(completeInitialization, reducedTiming.finished);
      return;
    }

    scheduleTransition(() => {
      root.classList.add("initialization-withdrawing");
    }, standardTiming.withdrawal);

    scheduleTransition(() => {
      statusMessage.textContent = "INITIALIZING BLAINE ENVIRONMENT";
      root.classList.add("initialization-running");
    }, standardTiming.initializing);

    scheduleTransition(() => {
      statusMessage.textContent = "ENVIRONMENT READY";
      root.classList.remove("initialization-running");
      root.classList.add("initialization-complete");
    }, standardTiming.complete);

    scheduleTransition(prepareHomepageOpening, standardTiming.opening);
    scheduleTransition(completeInitialization, standardTiming.finished);
  };

  const shouldShowSplash = forceIntro || (!directHome && !readSessionState());

  root.classList.add("js");

  if (shouldShowSplash) {
    setSplashActive();
  } else {
    setHomepageAvailable();
    root.classList.add("environment-ready");
    restoreRequestedAnchor();
  }

  initializeLink.addEventListener("click", (event) => {
    event.preventDefault();
    beginInitialization();
  });

  if (entranceSkip) {
    entranceSkip.addEventListener("click", (event) => {
      event.preventDefault();
      writeSessionState();
      completeInitialization();
    });
  }

  if (currentYear) {
    currentYear.textContent = String(new Date().getFullYear());
  }

  if (header) {
    const updateHeader = () => {
      header.classList.toggle("is-scrolled", window.scrollY > 12);
    };

    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });
  }

  if (!navToggle || !navigation) {
    return;
  }

  const setNavigationState = (isOpen) => {
    navToggle.setAttribute("aria-expanded", String(isOpen));
    navigation.classList.toggle("is-open", isOpen);
    root.classList.toggle("nav-open", isOpen);
  };

  navToggle.addEventListener("click", () => {
    setNavigationState(navToggle.getAttribute("aria-expanded") !== "true");
  });

  navigation.addEventListener("click", (event) => {
    if (event.target.closest("a")) {
      setNavigationState(false);
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && navToggle.getAttribute("aria-expanded") === "true") {
      setNavigationState(false);
      navToggle.focus();
    }
  });

  window.addEventListener("resize", () => {
    if (window.matchMedia("(min-width: 54.001rem)").matches) {
      setNavigationState(false);
    }
  });
})();
