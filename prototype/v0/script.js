window.addEventListener("DOMContentLoaded", function () {
  const initBtn = document.getElementById("initBtn");
  const splash = document.getElementById("splash");
  const welcome = document.getElementById("welcome");
  const conversation = document.getElementById("conversation");
  const systemStatus = document.getElementById("systemStatus");
  const nameForm = document.getElementById("nameForm");
  const visitorName = document.getElementById("visitorName");
  const orientationChoices = document.getElementById("orientationChoices");
  const resetBtn = document.getElementById("resetBtn");
  const settingsBtn = document.getElementById("settingsBtn");
  const settingsPanel = document.getElementById("settingsPanel");
  const settingsSpeedChoices = document.getElementById("settingsSpeedChoices");
  const settingsLevelChoices = document.getElementById("settingsLevelChoices");
  const settingsToneChoices = document.getElementById("settingsToneChoices");
  const principlesFooter = document.querySelector(".principles-footer");

  let tourIndex = 0;
  const STANDARD_TRANSITION_PAUSE_MS = 1500;

  function getOutputSpeedDelay() {
    const speed = localStorage.getItem("blaine.outputSpeed") || "normal";

    if (speed === "instant") return 0;
    if (speed === "fast") return 7;
    if (speed === "slow") return 32;

    return 18;
  }

  function getProfiles() {
    try {
      return JSON.parse(localStorage.getItem("blaine.profiles") || "[]");
    } catch {
      return [];
    }
  }

  function saveProfiles(profiles) {
    localStorage.setItem("blaine.profiles", JSON.stringify(profiles));
  }

  function rememberProfile(name) {
    const profiles = getProfiles();
    const existing = profiles.find(function (profile) {
      return profile.name.toLowerCase() === name.toLowerCase();
    });

    const profile = existing || {
      id: "profile:" + Date.now(),
      name: name
    };

    if (!existing) {
      profiles.push(profile);
      saveProfiles(profiles);
    }

    localStorage.setItem("blaine.activeProfileId", profile.id);
    localStorage.setItem("blaine.visitorName", profile.name);
    return profile;
  }

  function getActiveProfile() {
    const profiles = getProfiles();
    const activeProfileId = localStorage.getItem("blaine.activeProfileId");
    return profiles.find(function (profile) {
      return profile.id === activeProfileId;
    }) || null;
  }

  const storedProfile = getActiveProfile();
  const storedName = storedProfile ? storedProfile.name : localStorage.getItem("blaine.visitorName");

  const introLines = [
    "Hi.",
    "My name is blAIne.",
    "Before we begin, I'd like to get oriented with you.",
    "I can remember basic preferences in this browser so future visits can pick up more naturally."
  ];

  const tourNodes = [
    {
      title: "Who is Blaine?",
      beginner: "Blaine is the person building this ecosystem. The work starts from real problems he is trying to understand, organize, and solve.",
      intermediate: "Blaine is an independent builder and researcher creating a connected ecosystem of AI projects, infrastructure, and human-centered systems.",
      advanced: "Blaine is developing a personal research and engineering ecosystem around governance, diagnostics, knowledge systems, accessibility, and human capability.",
      expert: "Blaine is the originating human operator behind a domain-oriented AI ecosystem focused on orchestration, governance, continuity, validation, and human-AI collaboration."
    },
    {
      title: "What is blAIne?",
      beginner: "blAIne is the larger system that connects the ideas, projects, tools, and research shown here.",
      intermediate: "blAIne is an ecosystem of projects, research, infrastructure, and specialized AI systems that work together.",
      advanced: "blAIne is an orchestration ecosystem built around specialized domains, knowledge retrieval, governance, and human-AI collaboration.",
      expert: "blAIne is a domain-oriented orchestration architecture coordinating specialized systems, retrieval infrastructure, governance frameworks, and human participation."
    },
    {
      title: "Hardware vs Orchestrator",
      beginner: "Some parts of blAIne are physical machines. Other parts are the systems that coordinate what those machines and tools do.",
      intermediate: "The hardware provides compute and storage. The orchestrator decides how different tools, models, and knowledge systems work together.",
      advanced: "blAIne separates physical infrastructure from orchestration logic so compute, storage, models, and workflows can evolve independently.",
      expert: "The hardware layer supplies local compute and storage capacity; the orchestration layer coordinates model routing, domain context, governance constraints, and task execution."
    },
    {
      title: "Specialization",
      beginner: "No one system should try to be good at everything. Different parts of blAIne can become good at different jobs.",
      intermediate: "Specialization lets different systems focus on different tasks, domains, or kinds of knowledge.",
      advanced: "Specialized systems reduce overload by focusing capability, context, and behavior around specific domains or workflows.",
      expert: "Specialization partitions capability across bounded domains to reduce context contamination, improve task fit, and support governed orchestration."
    },
    {
      title: "Domains",
      beginner: "A domain is an area of knowledge or work. Each domain can have its own information, tools, and rules.",
      intermediate: "Domains organize the ecosystem into focused areas like projects, research, diagnostics, accessibility, or governance.",
      advanced: "Domains provide structured boundaries for knowledge, retrieval, tools, models, policies, and evaluation.",
      expert: "Domains act as governed capability partitions containing scoped knowledge, retrieval sets, task affordances, policy constraints, and specialized operational context."
    },
    {
      title: "Retrieval and Training",
      beginner: "Some things an AI learns during training. Other things it looks up when needed.",
      intermediate: "Training shapes what a model can do. Retrieval gives it relevant information at the moment it needs it.",
      advanced: "Training builds general capability. Retrieval augments that capability with current or domain-specific context.",
      expert: "Model weights encode learned behavior; retrieval injects dynamic, source-bound context at inference time without requiring the model to memorize everything."
    },
    {
      title: "Specialization Orchestration",
      beginner: "The goal is not just many specialized parts. The goal is helping those parts work together.",
      intermediate: "blAIne coordinates specialized systems so the right tool, knowledge, or domain can support the right task.",
      advanced: "Specialization orchestration connects domain systems, retrieval, models, governance, and workflows into a coordinated environment.",
      expert: "Specialization orchestration routes tasks through governed domain capabilities, coordinating retrieval, model behavior, validation, and human participation across the ecosystem."
    }
  ];

  const ecosystemAreas = [
    "Projects",
    "Research",
    "Domains",
    "Architecture",
    "Hardware"
  ];

  function getUnderstandingLevel() {
    return localStorage.getItem("blaine.understandingLevel") || "intermediate";
  }

  function renderBlAIneText(text) {
    return text.replaceAll(
      "blAIne",
      '<span class="blai-name">bl<span class="ai">AI</span>ne</span>'
    );
  }

  function renderBlAIne(element) {
    element.innerHTML = renderBlAIneText(element.textContent);
  }

  function setSystemStatus(message) {
    if (!systemStatus) return;

    systemStatus.classList.remove("hidden");
    systemStatus.classList.remove("fading-out");
    systemStatus.innerHTML = renderBlAIneText(message);
  }

  function setSystemStatusLoading(baseMessage, dotCount) {
    if (!systemStatus) return;

    systemStatus.classList.remove("hidden");
    systemStatus.classList.remove("fading-out");
    systemStatus.innerHTML =
      renderBlAIneText(baseMessage) +
      '<span class="status-dot-slot">' +
      ".".repeat(dotCount) +
      '</span>';
  }

  function clearSystemStatus() {
    if (!systemStatus) return;

    systemStatus.classList.add("fading-out");

    setTimeout(function () {
      systemStatus.classList.add("hidden");
      systemStatus.classList.remove("fading-out");
      systemStatus.innerHTML = "";
    }, 900);
  }

  function typeText(element, text, index, done) {
    if (index >= text.length) {
      if (done) done();
      return;
    }

    element.innerHTML = renderBlAIneText(text.slice(0, index + 1));

    const delay = getOutputSpeedDelay();

    if (delay === 0) {
      element.innerHTML = renderBlAIneText(text);
      if (done) done();
      return;
    }

    setTimeout(function () {
      typeText(element, text, index + 1, done);
    }, delay);
  }

  function typeLine(text, done) {
    const p = document.createElement("p");
    p.className = "conversation-line";
    conversation.appendChild(p);
    typeText(p, text, 0, done);
  }

  function measuredTypingSpan(text) {
    const span = document.createElement("span");
    span.className = "typing-label";
    span.style.setProperty("--typing-width", Math.ceil(measureTextWidth(text)) + "px");
    return span;
  }

  function measureTextWidth(text) {
    const probe = document.createElement("span");
    probe.className = "typing-measure";
    probe.textContent = text;
    document.body.appendChild(probe);
    const width = probe.getBoundingClientRect().width;
    probe.remove();
    return width;
  }

  function typeBoxText(element, text, done) {
    element.textContent = "";
    element.classList.add("typing-box");

    const span = measuredTypingSpan(text);
    element.appendChild(span);

    typeText(span, text, 0, function () {
      if (done) done(span);
    });
  }

  function clearChoices() {
    orientationChoices.innerHTML = "";
    orientationChoices.classList.add("hidden");

    if (principlesFooter) {
      principlesFooter.classList.remove("covered");
    }
  }

  function showChoices(choices) {
    clearChoices();

    choices.forEach(function (choice) {
      const button = document.createElement("button");
      button.type = "button";
      button.dataset.choice = choice.value;
      if (choice.viewed) {
        button.dataset.viewed = "true";
      }

      orientationChoices.appendChild(button);

      typeBoxText(button, choice.label, function (span) {
        if (choice.viewed) {
          span.innerHTML = span.innerHTML.replace(
            "View Again:",
            '<span class="viewed-label"><span class="viewed-check">✓</span>View Again:</span>'
          );
        }
      });
    });

    orientationChoices.classList.remove("hidden");

    if (principlesFooter) {
      principlesFooter.classList.add("covered");
    }
  }

  function fadeConversationThen(callback) {
    setTimeout(function () {
      conversation.classList.add("fading-out");
      orientationChoices.classList.add("fading-out");

      setTimeout(function () {
        conversation.innerHTML = "";
        conversation.classList.remove("fading-out");
        orientationChoices.classList.remove("fading-out");
        clearChoices();

        if (callback) callback();
      }, 900);
    }, STANDARD_TRANSITION_PAUSE_MS);
  }

  function clearStageThen(callback) {
    conversation.classList.add("fading-out");
    orientationChoices.classList.add("fading-out");

    setTimeout(function () {
      conversation.innerHTML = "";
      conversation.classList.remove("fading-out");
      orientationChoices.classList.remove("fading-out");
      clearChoices();

      if (callback) callback();
    }, 900);
  }

  function acknowledgeThen(statusMessage, callback, conversationMessage) {
    clearChoices();

    if (conversationMessage) {
      typeLine(conversationMessage);
    }

    setSystemStatus(statusMessage);

    setTimeout(function () {
      clearSystemStatus();
      clearStageThen(callback);
    }, STANDARD_TRANSITION_PAUSE_MS);
  }

  function askUnderstandingLevel() {
    typeLine("How would you like information presented?", function () {
      showChoices([
        { value: "level:beginner", label: "Beginner" },
        { value: "level:intermediate", label: "Intermediate" },
        { value: "level:advanced", label: "Advanced" },
        { value: "level:expert", label: "Expert" }
      ]);
    });
  }

  function askTone() {
    typeLine("What communication tone should I use?", function () {
      showChoices([
        { value: "tone:professional", label: "Professional" },
        { value: "tone:conversational", label: "Conversational" },
        { value: "tone:direct", label: "Direct" },
        { value: "tone:technical", label: "Technical" },
        { value: "tone:playful", label: "Playful" }
      ]);
    });
  }

  function renderSettingsGroup(container, items, currentValue, dataName) {
    container.innerHTML = "";

    items.forEach(function (item) {
      const button = document.createElement("button");
      button.type = "button";
      button.dataset[dataName] = item.value;

      if (item.value === currentValue) {
        button.dataset.active = "true";
      }

      container.appendChild(button);
      typeBoxText(button, item.label);
    });
  }

  function renderSettings() {
    renderSettingsGroup(
      settingsSpeedChoices,
      [
        { value: "slow", label: "Slow" },
        { value: "normal", label: "Normal" },
        { value: "fast", label: "Fast" },
        { value: "instant", label: "Instant" }
      ],
      localStorage.getItem("blaine.outputSpeed") || "normal",
      "speed"
    );

    renderSettingsGroup(
      settingsLevelChoices,
      [
        { value: "beginner", label: "Beginner" },
        { value: "intermediate", label: "Intermediate" },
        { value: "advanced", label: "Advanced" },
        { value: "expert", label: "Expert" }
      ],
      localStorage.getItem("blaine.understandingLevel") || "intermediate",
      "level"
    );

    renderSettingsGroup(
      settingsToneChoices,
      [
        { value: "professional", label: "Professional" },
        { value: "conversational", label: "Conversational" },
        { value: "direct", label: "Direct" },
        { value: "technical", label: "Technical" },
        { value: "playful", label: "Playful" }
      ],
      localStorage.getItem("blaine.tone") || "professional",
      "tone"
    );
  }

  function toggleSettingsPanel() {
    const opening = settingsPanel.classList.contains("hidden");

    settingsPanel.classList.toggle("hidden");

    if (opening) {
      renderSettings();
    }
  }

  function showOrientationStart() {
    if (localStorage.getItem("blaine.preferencesInitialized") === "true") {
      typeLine("Your presentation preferences are already set. You can change them anytime with the Settings button.", function () {
        settingsBtn.classList.add("attention");

        setTimeout(function () {
          settingsBtn.classList.remove("attention");
          clearStageThen(function () {
            startGuidedTour();
          });
        }, STANDARD_TRANSITION_PAUSE_MS);
      });
      return;
    }

    typeLine("Before opening the ecosystem, I need to know how to explain it.", function () {
      setTimeout(function () {
        askUnderstandingLevel();
      }, 360);
    });
  }

  function getViewedTourNodes() {
    try {
      return JSON.parse(localStorage.getItem("blaine.viewedTourNodes") || "[]");
    } catch {
      return [];
    }
  }

  function saveViewedTourNodes(viewedNodes) {
    localStorage.setItem("blaine.viewedTourNodes", JSON.stringify(viewedNodes));
  }

  function markTourNodeViewed(index) {
    const viewedNodes = getViewedTourNodes();

    if (!viewedNodes.includes(index)) {
      viewedNodes.push(index);
      saveViewedTourNodes(viewedNodes);
    }
  }

  function renderOrientationHub() {
    conversation.innerHTML = "";
    clearChoices();

    const viewedNodes = getViewedTourNodes();
    const allViewed = tourNodes.every(function (_node, index) {
      return viewedNodes.includes(index);
    });

    const card = document.createElement("div");
    card.className = "tour-card";

    const status = document.createElement("p");
    status.className = "tour-status";
    status.textContent = allViewed ? "ORIENTATION COMPLETE" : "ORIENTATION HUB";

    const title = document.createElement("h2");
    title.className = "tour-title";
    const body = document.createElement("p");
    body.className = "tour-body";

    card.appendChild(status);
    card.appendChild(title);
    card.appendChild(body);
    conversation.appendChild(card);

    typeText(title, "Choose what to explore next.", 0, function () {
      typeText(
        body,
        allViewed
          ? "You have viewed each foundational concept. You can review any topic or unlock the ecosystem."
          : "These concepts introduce the foundation of the blAIne ecosystem. You can choose the order.",
        0
      );
    });

    const choices = tourNodes.map(function (node, index) {
      const viewed = viewedNodes.includes(index);

      return {
        value: "tour:view:" + index,
        label: (viewed ? "View Again: " : "View: ") + node.title,
        viewed: viewed
      };
    });

    if (allViewed) {
      choices.push({
        value: "tour:complete",
        label: "Unlock Ecosystem"
      });
    }

    showChoices(choices);
  }

  function showTourNode(index) {
    const level = getUnderstandingLevel();
    const node = tourNodes[index];

    conversation.innerHTML = "";
    clearChoices();

    const card = document.createElement("div");
    card.className = "tour-card";

    const status = document.createElement("p");
    status.className = "tour-status";
    status.textContent = "ORIENTATION CONCEPT";

    const title = document.createElement("h2");
    title.className = "tour-title";
    title.textContent = node.title;
    renderBlAIne(title);

    const body = document.createElement("p");
    body.className = "tour-body";

    card.appendChild(status);
    card.appendChild(title);
    card.appendChild(body);
    conversation.appendChild(card);

    markTourNodeViewed(index);

    typeText(body, node[level], 0, function () {
      showChoices([
        {
          value: "tour:hub",
          label: "Return To Orientation Hub"
        }
      ]);
    });
  }

  function startGuidedTour() {
    conversation.innerHTML = "";

    setSystemStatusLoading("Initializing orientation hub", 1);

    setTimeout(function () {
      clearSystemStatus();
      renderOrientationHub();
    }, STANDARD_TRANSITION_PAUSE_MS);
  }

  function showEcosystemUnlock() {
    conversation.innerHTML = "";
    clearChoices();

    const panel = document.createElement("div");
    panel.className = "ecosystem-panel";

    const heading = document.createElement("p");
    heading.className = "tour-status ecosystem-unlock-line";

    panel.appendChild(heading);
    conversation.appendChild(panel);

    typeText(heading, "ECOSYSTEM ACCESS UNLOCKED", 0, function () {
      setTimeout(function () {
        heading.classList.add("fading-out");
      }, STANDARD_TRANSITION_PAUSE_MS);
    });

    ecosystemAreas.forEach(function (area, index) {
      setTimeout(function () {
        const row = document.createElement("button");
        row.type = "button";
        row.className = "system-row";
        row.dataset.area = area.toLowerCase();

        const areaLabel = document.createElement("span");
        const onlineLabel = document.createElement("span");

        row.appendChild(areaLabel);
        row.appendChild(onlineLabel);
        panel.appendChild(row);

        typeBoxText(areaLabel, area);
        typeBoxText(onlineLabel, "ONLINE");
      }, 420 * (index + 1));
    });
  }

  function showRememberedIdentityOptions() {
    const profiles = getProfiles();
    const activeProfile = getActiveProfile();
    const activeName = activeProfile ? activeProfile.name : localStorage.getItem("blaine.visitorName");

    if (profiles.length > 1) {
      typeLine("I remember these names:", function () {
        typeLine(profiles.map(function (profile) {
          return profile.name;
        }).join(" • "), function () {
          typeLine("Who am I speaking with today?", function () {
            showChoices(profiles.map(function (profile) {
              return {
                value: "profile:" + profile.id,
                label: profile.name
              };
            }).concat([
              { value: "identity:no", label: "Someone Else" },
              { value: "identity:manage", label: "Forget A Remembered Name" }
            ]));
          });
        });
      });
      return;
    }

    if (profiles.length === 1) {
      localStorage.setItem("blaine.activeProfileId", profiles[0].id);
      localStorage.setItem("blaine.visitorName", profiles[0].name);

      typeLine("I have previously spoken with " + profiles[0].name + ".", function () {
        typeLine("Am I speaking with " + profiles[0].name + " today?", function () {
          showChoices([
            { value: "identity:yes", label: "Yes" },
            { value: "identity:no", label: "No" },
            { value: "identity:reset", label: "Forget This Name" }
          ]);
        });
      });
      return;
    }

    if (activeName) {
      typeLine("I have previously spoken with " + activeName + ".", function () {
        typeLine("Am I speaking with " + activeName + " today?", function () {
          showChoices([
            { value: "identity:yes", label: "Yes" },
            { value: "identity:no", label: "No" },
            { value: "identity:reset", label: "Forget This Name" }
          ]);
        });
      });
      return;
    }

    nameForm.classList.remove("hidden");
    visitorName.focus();
  }

  function showIntroLines(index) {
    if (index >= introLines.length) {
      const profiles = getProfiles();

      if (profiles.length > 1) {
        typeLine("I remember these names:", function () {
          typeLine(profiles.map(function (profile) {
            return profile.name;
          }).join(" • "), function () {
            typeLine("Who am I speaking with today?", function () {
              showChoices(profiles.map(function (profile) {
                return {
                  value: "profile:" + profile.id,
                  label: profile.name
                };
              }).concat([
                { value: "identity:no", label: "Someone Else" },
                { value: "identity:manage", label: "Forget A Remembered Name" }
              ]));
            });
          });
        });
      } else if (storedName) {
        typeLine("I have previously spoken with " + storedName + ".", function () {
          typeLine("Am I speaking with " + storedName + " today?", function () {
            showChoices([
              { value: "identity:yes", label: "Yes" },
              { value: "identity:no", label: "No" },
              { value: "identity:reset", label: "Forget This Name" }
            ]);
          });
        });
      } else {
        nameForm.classList.remove("hidden");
        visitorName.focus();
      }
      return;
    }

    typeLine(introLines[index], function () {
      setTimeout(function () {
        showIntroLines(index + 1);
      }, 360);
    });
  }

  function beginIntro() {
    splash.classList.add("lifted");
    welcome.classList.add("active");

    setTimeout(function () {
      clearSystemStatus();
    }, 2200);

    setTimeout(function () {
      showIntroLines(0);
    }, 850);
  }

  settingsBtn.addEventListener("click", function () {
    toggleSettingsPanel();
  });

  settingsSpeedChoices.addEventListener("click", function (event) {
    const button = event.target.closest("button");
    if (!button) return;

    localStorage.setItem("blaine.outputSpeed", button.dataset.speed);
    renderSettings();
    settingsPanel.classList.add("hidden");
  });

  settingsLevelChoices.addEventListener("click", function (event) {
    const button = event.target.closest("button");
    if (!button) return;

    localStorage.setItem("blaine.understandingLevel", button.dataset.level);
    renderSettings();
    settingsPanel.classList.add("hidden");
  });

  settingsToneChoices.addEventListener("click", function (event) {
    const button = event.target.closest("button");
    if (!button) return;

    localStorage.setItem("blaine.tone", button.dataset.tone);
    renderSettings();
    settingsPanel.classList.add("hidden");
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && !settingsPanel.classList.contains("hidden")) {
      settingsPanel.classList.add("hidden");
    }
  });

  resetBtn.addEventListener("click", function () {
    Object.keys(localStorage).forEach(function (key) {
      if (key.startsWith("blaine.")) {
        localStorage.removeItem(key);
      }
    });

    sessionStorage.clear();

    document.cookie.split(";").forEach(function (cookie) {
      document.cookie = cookie
        .replace(/^ +/, "")
        .replace(/=.*/, "=;expires=" + new Date(0).toUTCString() + ";path=/");
    });

    window.location.href = window.location.pathname + "?reset=" + Date.now();
  });

  initBtn.addEventListener("click", function () {
    if (initBtn.disabled) return;

    initBtn.disabled = true;
    initBtn.classList.add("loading");

    let dots = 1;
    initBtn.innerHTML = "Initialize";
    setSystemStatusLoading("Initializing blAIne", dots);

    const interval = setInterval(function () {
      dots = (dots % 3) + 1;
      setSystemStatusLoading("Initializing blAIne", dots);
    }, 450);

    setTimeout(function () {
      clearInterval(interval);
      beginIntro();
    }, 1800);
  });

  nameForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = visitorName.value.trim();
    if (!name) return;

    rememberProfile(name);
    nameForm.classList.add("hidden");

    acknowledgeThen("Name registered.", function () {
      showOrientationStart();
    }, "Thank you, " + name + ".");
  });

  orientationChoices.addEventListener("click", function (event) {
    const button = event.target.closest("button");
    if (!button) return;

    const choice = button.dataset.choice;
    clearChoices();

    if (choice.startsWith("profile:") && !choice.startsWith("profile:remove:")) {
      const profileId = choice.replace("profile:", "");
      const profile = getProfiles().find(function (item) {
        return item.id === profileId;
      });

      if (!profile) {
        typeLine("I could not find that remembered profile.");
        return;
      }

      localStorage.setItem("blaine.activeProfileId", profile.id);
      localStorage.setItem("blaine.visitorName", profile.name);

      acknowledgeThen("Profile selected.", function () {
        showOrientationStart();
      }, "Welcome back, " + profile.name + ".");

      return;
    }

    if (choice === "identity:yes") {
      const profile = getActiveProfile();
      const name = profile ? profile.name : localStorage.getItem("blaine.visitorName");

      acknowledgeThen("Profile confirmed.", function () {
        showOrientationStart();
      }, "Welcome back, " + (name || "visitor") + ".");
      return;
    }

    if (choice === "identity:no") {
      localStorage.removeItem("blaine.activeProfileId");
      localStorage.removeItem("blaine.visitorName");

      acknowledgeThen("Identity cleared.", function () {
        nameForm.classList.remove("hidden");
        visitorName.focus();
      }, "Understood. I won't assume that identity.");
      return;
    }

    if (choice === "identity:reset") {
      const activeProfileId = localStorage.getItem("blaine.activeProfileId");
      const profiles = getProfiles().filter(function (profile) {
        return profile.id !== activeProfileId;
      });

      saveProfiles(profiles);
      localStorage.removeItem("blaine.activeProfileId");
      localStorage.removeItem("blaine.visitorName");

      acknowledgeThen("Profile removed.", function () {
        nameForm.classList.remove("hidden");
        visitorName.focus();
      }, "Remembered name removed for this browser.");
      return;
    }

    if (choice === "identity:manage") {
      acknowledgeThen("Profile manager opened.", function () {
        const profiles = getProfiles();

        typeLine("Which remembered name would you like to remove?", function () {
          showChoices(
            profiles.map(function (profile) {
              return {
                value: "profile:remove:" + profile.id,
                label: profile.name
              };
            }).concat([
              { value: "profile:remove:cancel", label: "Cancel" }
            ])
          );
        });
      });

      return;
    }

    if (choice.startsWith("profile:remove:")) {
      const profileId = choice.replace("profile:remove:", "");

      if (profileId === "cancel") {
        window.location.reload();
        return;
      }

      const remainingProfiles = getProfiles().filter(function (profile) {
        return profile.id !== profileId;
      });

      saveProfiles(remainingProfiles);

      if (localStorage.getItem("blaine.activeProfileId") === profileId) {
        localStorage.removeItem("blaine.activeProfileId");
        localStorage.removeItem("blaine.visitorName");
      }

      acknowledgeThen("Profile removed.", function () {
        showRememberedIdentityOptions();
      }, "Remembered name removed.");

      return;
    }

    if (choice.startsWith("level:")) {
      const level = choice.replace("level:", "");
      localStorage.setItem("blaine.understandingLevel", level);
      acknowledgeThen("Understanding level registered.", function () {
        askTone();
      }, "I'll present information at the " + level + " level.");
      return;
    }

    if (choice.startsWith("tone:")) {
      const tone = choice.replace("tone:", "");
      localStorage.setItem("blaine.tone", tone);
      acknowledgeThen("Tone preference registered.", function () {
        localStorage.setItem("blaine.preferencesInitialized", "true");
        settingsBtn.classList.add("attention");

        typeLine("You can change these settings anytime with the Settings button.", function () {
          setTimeout(function () {
            settingsBtn.classList.remove("attention");
            clearStageThen(function () {
              startGuidedTour();
            });
          }, STANDARD_TRANSITION_PAUSE_MS);
        });
      }, "I'll use a " + tone + " tone.");
      return;
    }

    if (choice.startsWith("tour:view:")) {
      const nodeIndex = Number(choice.replace("tour:view:", ""));

      clearStageThen(function () {
        showTourNode(nodeIndex);
      });
      return;
    }

    if (choice === "tour:hub") {
      clearStageThen(function () {
        renderOrientationHub();
      });
      return;
    }

    if (choice === "tour:complete") {
      clearStageThen(function () {
        showEcosystemUnlock();
      });
    }
  });
});
