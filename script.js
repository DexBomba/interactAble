"use strict";


/* ============================================================
   InteractAble
   Complete Interactive Prototype JavaScript
============================================================ */


/* ============================================================
   DOM REFERENCES
============================================================ */

const body = document.body;


/* Navigation */

const menuToggle = document.getElementById("menu-toggle");
const mainNavigation = document.getElementById("main-navigation");
const navLinks = document.querySelectorAll(".nav-link");


/* 01 Visual Accessibility */

const sampleImage = document.getElementById("sample-image");
const sampleImageOverlay = document.getElementById("sample-image-overlay");
const sampleImageOverlayText = document.getElementById("sample-image-overlay-text");
const altModeButtons = document.querySelectorAll(".alt-mode-button");
const altCodeText = document.getElementById("alt-code-text");
const altScreenreaderOutput = document.getElementById("alt-screenreader-output");
const toggleDescription = document.getElementById("toggle-description");
const descriptionDetails = document.getElementById("description-details");


/* 02 Hearing Accessibility */

const mockVideo = document.getElementById("mock-video");
const videoScreenPlay = document.getElementById("video-screen-play");
const playSymbolIcon = document.getElementById("play-symbol-icon");
const videoPlayToggle = document.getElementById("video-play-toggle");
const videoRestart = document.getElementById("video-restart");
const videoProgressbar = document.getElementById("video-progressbar");
const videoProgressFill = document.getElementById("video-progress-fill");
const videoTime = document.getElementById("video-time");
const videoStatus = document.getElementById("video-status");
const captionToggle = document.getElementById("caption-toggle");
const captionDisplay = document.getElementById("caption-display");
const transcriptToggle = document.getElementById("transcript-toggle");
const transcript = document.getElementById("transcript");
const transcriptCueLines = document.querySelectorAll("#transcript p[data-cue-index]");


/* 03 Motor Accessibility */

const focusModeToggle = document.getElementById("focus-mode-toggle");
const focusModeTitle = document.getElementById("focus-mode-title");
const keyboardDemoArea = document.getElementById("keyboard-demo-area");
const keyboardButtons = document.querySelectorAll(".keyboard-test");
const keyboardResult = document.getElementById("keyboard-result");
const keyboardStepBadge = document.getElementById("keyboard-step-badge");


/* 04 Cognitive Accessibility */

const poorRetryButton = document.getElementById("poor-retry-btn");
const poorFeedback = document.getElementById("poor-feedback");
const goodTryButton = document.getElementById("good-try-btn");
const goodResetButton = document.getElementById("good-reset-btn");
const goodFeedback = document.getElementById("good-feedback");
const cognitiveCompareToggle = document.getElementById("cognitive-compare-toggle");
const cognitiveCompareDetails = document.getElementById("cognitive-compare-details");


/* 05 Motion Accessibility */

const motionModeToggle = document.getElementById("motion-mode-toggle");
const motionModeTitle = document.getElementById("motion-mode-title");
const motionModeDescription = document.getElementById("motion-mode-description");
const runMotionDemo = document.getElementById("run-motion-demo");
const motionStage = document.getElementById("motion-stage");
const motionObject = document.getElementById("motion-object");
const motionStatus = document.getElementById("motion-status");


/* 06 Ethical Accessibility */

const ethicalButtons = document.querySelectorAll(".ethical-answer");
const ethicalProgress = document.getElementById("ethical-progress");
const ethicalToggleAll = document.getElementById("ethical-toggle-all");


/* WCAG / POUR Quiz */

const quizItems = document.querySelectorAll(".quiz-item");
const quizScoreElement = document.getElementById("pour-quiz-score");


/* Accessibility Settings */

const decreaseTextButton = document.getElementById("decrease-text");
const increaseTextButton = document.getElementById("increase-text");
const textSizeValue = document.getElementById("text-size-value");
const contrastToggle = document.getElementById("contrast-toggle");
const spacingToggle = document.getElementById("spacing-toggle");
const underlineLinksToggle = document.getElementById("underline-links-toggle");
const resetSettingsButton = document.getElementById("reset-settings");
const settingsStatus = document.getElementById("settings-status");


/* Mobile Design Lab & Simulator */

const viewportWidthReadout = document.getElementById("viewport-width-readout");
const previewLayoutButtons = document.querySelectorAll(".preview-layout-btn");
const touchTargetButtons = document.querySelectorAll(".touch-target-btn");
const deviceMockup = document.getElementById("device-mockup");
const phoneNavChip = document.getElementById("phone-nav-chip");
const phoneMiniDrawer = document.getElementById("phone-mini-drawer");
const phoneToast = document.getElementById("phone-toast");
const phoneTestAction = document.getElementById("phone-test-action");
const deviceFeedback = document.getElementById("device-feedback");

const thumbPhone = document.getElementById("thumb-phone");
const thumbHandButtons = document.querySelectorAll(".thumb-hand-btn");
const thumbPlacementButtons = document.querySelectorAll(".thumb-placement-btn");
const thumbTopSave = document.getElementById("thumb-top-save");
const thumbTopInfo = document.getElementById("thumb-top-info");
const thumbBottomSave = document.getElementById("thumb-bottom-save");
const thumbUiButtons = document.querySelectorAll(".thumb-ui-btn");
const thumbZoneStatus = document.getElementById("thumb-zone-status");

const reflowModeButtons = document.querySelectorAll(".reflow-mode-btn");
const reflowViewport = document.getElementById("reflow-viewport");
const reflowStatus = document.getElementById("reflow-status");

const mobileInputModeButtons = document.querySelectorAll(".mobile-input-mode-btn");
const mobileInputSandbox = document.getElementById("mobile-input-sandbox");
const demoMobileEmail = document.getElementById("demo-mobile-email");
const demoMobilePin = document.getElementById("demo-mobile-pin");
const mobileInputStatus = document.getElementById("mobile-input-status");


/* Feedback */

const feedbackForm = document.getElementById("feedback-form");
const feedbackCategory = document.getElementById("feedback-category");
const feedbackMessage = document.getElementById("feedback-message");
const feedbackRatingGroup = document.querySelector(".rating-group");
const feedbackStatus = document.getElementById("feedback-status");
const savedFeedbackSection = document.getElementById("saved-feedback-section");
const savedFeedbackSummary = document.getElementById("saved-feedback-summary");
const savedFeedbackContainer = document.getElementById("saved-feedback");
const exportFeedbackButton = document.getElementById("export-feedback");
const clearFeedbackButton = document.getElementById("clear-feedback");
const clearConfirmBanner = document.getElementById("clear-confirm-banner");
const confirmClearFeedbackButton = document.getElementById("confirm-clear-feedback");
const cancelClearFeedbackButton = document.getElementById("cancel-clear-feedback");


/* Footer */

const currentYear = document.getElementById("current-year");


/* ============================================================
   CONSTANTS & STORAGE KEYS
============================================================ */

const DEFAULT_TEXT_SIZE = 100;
const MIN_TEXT_SIZE = 80;
const MAX_TEXT_SIZE = 150;
const TEXT_SIZE_STEP = 10;

const TEXT_SIZE_KEY = "InteractAble-text-size";
const CONTRAST_KEY = "InteractAble-high-contrast";
const SPACING_KEY = "InteractAble-text-spacing";
const UNDERLINE_LINKS_KEY = "InteractAble-underline-links";
const FEEDBACK_KEY = "InteractAble-feedback";


/* ============================================================
   SHARED HELPERS
============================================================ */

function saveLocal(key, value) {
    try {
        localStorage.setItem(key, JSON.stringify(value));
        return true;
    } catch (error) {
        console.warn("Unable to save to localStorage:", error);
        return false;
    }
}


function loadLocal(key, fallbackValue) {
    try {
        const storedValue = localStorage.getItem(key);

        if (storedValue === null) {
            return fallbackValue;
        }

        return JSON.parse(storedValue);
    } catch (error) {
        console.warn("Unable to read localStorage:", error);
        return fallbackValue;
    }
}


function removeLocal(key) {
    try {
        localStorage.removeItem(key);
    } catch (error) {
        console.warn("Unable to remove localStorage item:", error);
    }
}


function setButtonSelection(buttons, activeButton) {
    buttons.forEach((btn) => {
        const isActive = btn === activeButton;
        btn.setAttribute("aria-pressed", String(isActive));
        btn.classList.toggle("is-selected", isActive);
        btn.classList.toggle("primary-button", isActive);
        btn.classList.toggle("secondary-button", !isActive);
    });
}


function bindExpandablePanel(button, panel, openLabel, closedLabel) {
    if (!button || !panel) {
        return;
    }

    button.addEventListener("click", () => {
        const willShow = panel.hidden;
        panel.hidden = !willShow;
        button.setAttribute("aria-expanded", String(willShow));
        button.textContent = willShow ? openLabel : closedLabel;
    });
}


function createTextElement(tagName, text, className = "") {
    const element = document.createElement(tagName);
    element.textContent = text;

    if (className) {
        element.className = className;
    }

    return element;
}


/* ============================================================
   MOBILE NAVIGATION
============================================================ */

function closeMobileNav(returnFocus = false) {
    if (!mainNavigation || !menuToggle) {
        return;
    }

    const wasOpen = mainNavigation.classList.contains("open");
    mainNavigation.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");

    if (returnFocus && wasOpen) {
        menuToggle.focus();
    }
}


if (menuToggle && mainNavigation) {
    menuToggle.addEventListener("click", () => {
        const isOpen = mainNavigation.classList.toggle("open");
        menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.forEach((link) => {
        link.addEventListener("click", () => closeMobileNav(false));
    });

    document.addEventListener("click", (event) => {
        if (
            !mainNavigation.contains(event.target) &&
            !menuToggle.contains(event.target)
        ) {
            closeMobileNav(false);
        }
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
            closeMobileNav(true);
        }
    });
}


/* ============================================================
   ACTIVE NAVIGATION OBSERVER
============================================================ */

const observedSections = [
    "home",
    "lab",
    "pour",
    "settings",
    "mobile-design",
    "feedback"
]
    .map((id) => document.getElementById(id))
    .filter(Boolean);

if (observedSections.length > 0 && "IntersectionObserver" in window) {
    const sectionObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) {
                    return;
                }

                const currentId = entry.target.id;

                navLinks.forEach((link) => {
                    link.classList.toggle(
                        "active",
                        link.getAttribute("href") === `#${currentId}`
                    );
                });
            });
        },
        {
            root: null,
            rootMargin: "-35% 0px -55% 0px",
            threshold: 0
        }
    );

    observedSections.forEach((section) => sectionObserver.observe(section));
}


/* ============================================================
   01 VISUAL ACCESSIBILITY DEMO
============================================================ */

const ALT_TEXT_MODES = {
    none: {
        ariaLabel: "Unlabeled image",
        code: "<!-- Missing alt attribute --> <img src=\"campus_study_01.png\">",
        output: "Screen reader announces: “campus_study_01.png, image” — the user has no idea what the picture shows.",
        missingOverlay: true,
        overlayMessage: "Without alt text, a non-visual user only hears the filename."
    },
    vague: {
        ariaLabel: "student laptop",
        code: "alt=\"student laptop\"",
        output: "Screen reader announces: “student laptop, image” — too brief to explain the learning context or action.",
        missingOverlay: false,
        overlayMessage: ""
    },
    good: {
        ariaLabel: "A student sitting at a desk while using a laptop to access an online learning website.",
        code: "alt=\"A student sitting at a desk while using a laptop to access an online learning website.\"",
        output: "Screen reader announces: “A student sitting at a desk while using a laptop to access an online learning website.”",
        missingOverlay: false,
        overlayMessage: ""
    }
};

altModeButtons.forEach((button) => {
    button.addEventListener("click", () => {
        const mode = ALT_TEXT_MODES[button.dataset.altMode];
        if (!mode) {
            return;
        }

        setButtonSelection(altModeButtons, button);

        if (sampleImage) {
            sampleImage.setAttribute("aria-label", mode.ariaLabel);
            sampleImage.classList.toggle("is-missing-alt", mode.missingOverlay);
        }

        if (sampleImageOverlay && sampleImageOverlayText) {
            sampleImageOverlay.hidden = !mode.missingOverlay;
            sampleImageOverlayText.textContent = mode.overlayMessage;
        }

        if (altCodeText) {
            altCodeText.textContent = mode.code;
        }

        if (altScreenreaderOutput) {
            altScreenreaderOutput.textContent = mode.output;
        }
    });
});

bindExpandablePanel(
    toggleDescription,
    descriptionDetails,
    "Hide Explanation",
    "Why is this useful?"
);


/* ============================================================
   02 HEARING ACCESSIBILITY DEMO (PLAYBACK + TIMED CAPTIONS)
============================================================ */

const VIDEO_DURATION_SECONDS = 12;
const VIDEO_CUES = [
    { start: 0, end: 3, text: "Welcome to the campus announcement." },
    { start: 3, end: 6, text: "Enrollment for the first semester begins Monday at 8:00 AM." },
    { start: 6, end: 9, text: "Students should prepare the required documents" },
    { start: 9, end: 12, text: "before visiting the enrollment office." }
];

let captionsEnabled = false;
let isVideoPlaying = false;
let videoElapsedSeconds = 0;
let videoPlaybackTimer = null;


function formatTime(seconds) {
    const whole = Math.floor(seconds);
    const mins = Math.floor(whole / 60);
    const secs = String(whole % 60).padStart(2, "0");
    return `${mins}:${secs}`;
}


function getActiveCueIndex(elapsedSeconds) {
    if (elapsedSeconds <= 0 && !isVideoPlaying) {
        return -1;
    }

    const index = VIDEO_CUES.findIndex(
        (cue) => elapsedSeconds >= cue.start && elapsedSeconds < cue.end
    );

    if (index !== -1) {
        return index;
    }

    return elapsedSeconds >= VIDEO_DURATION_SECONDS ? VIDEO_CUES.length - 1 : 0;
}


function syncVideoUI() {
    const clamped = Math.min(videoElapsedSeconds, VIDEO_DURATION_SECONDS);
    const progressPercent = (clamped / VIDEO_DURATION_SECONDS) * 100;
    const cueIndex = getActiveCueIndex(clamped);

    if (mockVideo) {
        mockVideo.classList.toggle("is-playing", isVideoPlaying);
    }

    if (videoProgressFill) {
        videoProgressFill.style.width = `${progressPercent}%`;
    }

    if (videoProgressbar) {
        videoProgressbar.setAttribute("aria-valuenow", String(Math.floor(clamped)));
    }

    if (videoTime) {
        videoTime.textContent = `${formatTime(clamped)} / ${formatTime(VIDEO_DURATION_SECONDS)}`;
    }

    if (playSymbolIcon) {
        playSymbolIcon.textContent = isVideoPlaying
            ? "⏸"
            : clamped >= VIDEO_DURATION_SECONDS
                ? "↻"
                : "▶";
    }

    if (videoPlayToggle) {
        videoPlayToggle.setAttribute("aria-pressed", String(isVideoPlaying));
        videoPlayToggle.textContent = isVideoPlaying
            ? "Pause Announcement"
            : clamped >= VIDEO_DURATION_SECONDS
                ? "Replay Announcement"
                : "Play Announcement";
    }

    if (videoScreenPlay) {
        videoScreenPlay.setAttribute(
            "aria-label",
            isVideoPlaying ? "Pause campus announcement simulation" : "Play campus announcement simulation"
        );
    }

    if (captionDisplay) {
        if (!captionsEnabled) {
            captionDisplay.textContent = "";
        } else if (cueIndex >= 0) {
            captionDisplay.textContent = VIDEO_CUES[cueIndex].text;
        } else {
            captionDisplay.textContent = "Captions enabled. Press Play Announcement to view timed captions.";
        }
    }

    transcriptCueLines.forEach((line) => {
        const lineIndex = Number(line.dataset.cueIndex);
        line.classList.toggle("is-active-cue", cueIndex === lineIndex);
    });
}


function stopVideoPlayback() {
    if (videoPlaybackTimer) {
        clearInterval(videoPlaybackTimer);
        videoPlaybackTimer = null;
    }
    isVideoPlaying = false;
    syncVideoUI();
}


function toggleVideoPlayback() {
    if (isVideoPlaying) {
        stopVideoPlayback();
        if (videoStatus) {
            videoStatus.textContent = "Playback paused. Toggle Captions or Show Transcript to follow along.";
        }
        return;
    }

    if (videoElapsedSeconds >= VIDEO_DURATION_SECONDS) {
        videoElapsedSeconds = 0;
    }

    isVideoPlaying = true;
    syncVideoUI();

    if (videoStatus) {
        videoStatus.textContent = captionsEnabled
            ? "Playing muted announcement with live captions enabled."
            : "Playing muted announcement without captions — notice how audio information is lost.";
    }

    videoPlaybackTimer = setInterval(() => {
        videoElapsedSeconds += 0.25;

        if (videoElapsedSeconds >= VIDEO_DURATION_SECONDS) {
            videoElapsedSeconds = VIDEO_DURATION_SECONDS;
            stopVideoPlayback();

            if (videoStatus) {
                videoStatus.textContent = "Announcement complete. Try replaying with Captions or the Transcript.";
            }
            return;
        }

        syncVideoUI();
    }, 250);
}


if (videoPlayToggle) {
    videoPlayToggle.addEventListener("click", toggleVideoPlayback);
}

if (videoScreenPlay) {
    videoScreenPlay.addEventListener("click", toggleVideoPlayback);
}

if (videoRestart) {
    videoRestart.addEventListener("click", () => {
        stopVideoPlayback();
        videoElapsedSeconds = 0;
        syncVideoUI();

        if (videoStatus) {
            videoStatus.textContent = "Announcement reset to 0:00.";
        }
    });
}

if (captionToggle && captionDisplay) {
    captionToggle.addEventListener("click", () => {
        captionsEnabled = !captionsEnabled;
        captionToggle.setAttribute("aria-pressed", String(captionsEnabled));
        captionToggle.textContent = captionsEnabled
            ? "Turn Captions Off"
            : "Turn Captions On";

        syncVideoUI();

        if (videoStatus && isVideoPlaying) {
            videoStatus.textContent = captionsEnabled
                ? "Captions turned on while playing."
                : "Captions turned off.";
        }
    });
}

bindExpandablePanel(
    transcriptToggle,
    transcript,
    "Hide Transcript",
    "Show Transcript"
);

syncVideoUI();


/* ============================================================
   03 MOTOR ACCESSIBILITY DEMO
============================================================ */

let highVisibilityFocusEnabled = false;
let currentKeyboardStep = 2;
let lastInputWasKeyboard = false;
let suppressNextFocusOverwrite = false;

document.addEventListener("keydown", (event) => {
    if (event.key === "Tab" || event.key === "Enter" || event.key === " ") {
        lastInputWasKeyboard = true;
    }
});

document.addEventListener("pointerdown", () => {
    lastInputWasKeyboard = false;
});


function updateStepBadge() {
    if (keyboardStepBadge) {
        keyboardStepBadge.textContent = `Step ${currentKeyboardStep} of 3`;
    }
}


if (focusModeToggle && keyboardDemoArea && focusModeTitle) {
    focusModeToggle.addEventListener("click", () => {
        highVisibilityFocusEnabled = !highVisibilityFocusEnabled;

        keyboardDemoArea.classList.toggle(
            "high-visibility-focus",
            highVisibilityFocusEnabled
        );

        focusModeToggle.setAttribute(
            "aria-pressed",
            String(highVisibilityFocusEnabled)
        );

        focusModeTitle.textContent = highVisibilityFocusEnabled
            ? "High-Visibility Focus"
            : "Normal Focus";

        focusModeToggle.textContent = highVisibilityFocusEnabled
            ? "Use Normal Focus"
            : "Enable High-Visibility Focus";

        if (keyboardResult) {
            keyboardResult.textContent = highVisibilityFocusEnabled
                ? "High-visibility focus enabled on Previous. Press Tab to compare."
                : "Normal focus enabled on Previous. Press Tab to compare.";
        }

        const firstKeyboardButton = keyboardButtons[0];
        if (firstKeyboardButton) {
            suppressNextFocusOverwrite = true;
            firstKeyboardButton.focus();
        }
    });
}

keyboardButtons.forEach((button) => {
    button.addEventListener("click", () => {
        const action = button.dataset.action || "Button";
        const methodLabel = lastInputWasKeyboard ? "keyboard" : "pointer";

        if (action === "Previous") {
            currentKeyboardStep = Math.max(1, currentKeyboardStep - 1);
            updateStepBadge();
            if (keyboardResult) {
                keyboardResult.textContent = `Moved back to Step ${currentKeyboardStep} of 3 using ${methodLabel}.`;
            }
            return;
        }

        if (action === "Next") {
            currentKeyboardStep = Math.min(3, currentKeyboardStep + 1);
            updateStepBadge();
            if (keyboardResult) {
                keyboardResult.textContent = `Moved forward to Step ${currentKeyboardStep} of 3 using ${methodLabel}.`;
            }
            return;
        }

        if (keyboardResult) {
            keyboardResult.textContent = `Selected Step ${currentKeyboardStep} of 3 using ${methodLabel}.`;
        }
    });

    button.addEventListener("focus", () => {
        if (suppressNextFocusOverwrite) {
            suppressNextFocusOverwrite = false;
            return;
        }

        const action = button.dataset.action || "Button";
        if (keyboardResult) {
            keyboardResult.textContent = `${action} button currently has keyboard focus.`;
        }
    });
});

updateStepBadge();


/* ============================================================
   04 COGNITIVE ACCESSIBILITY DEMO
============================================================ */

let poorRetryCount = 0;

if (poorRetryButton && poorFeedback) {
    poorRetryButton.addEventListener("click", () => {
        poorRetryCount += 1;
        poorFeedback.textContent = `Code 0x004-A7 (attempt ${poorRetryCount}): Validation failed again. No guidance provided.`;
    });
}

if (goodTryButton && goodFeedback) {
    goodTryButton.addEventListener("click", () => {
        goodFeedback.textContent = "Checked form: please verify your email format and password, or choose Reset Password.";
    });
}

if (goodResetButton && goodFeedback) {
    goodResetButton.addEventListener("click", () => {
        goodFeedback.textContent = "Recovery started: a clear password reset link would be sent to your email address.";
    });
}

bindExpandablePanel(
    cognitiveCompareToggle,
    cognitiveCompareDetails,
    "Hide Comparison Details",
    "What makes the second message clearer?"
);


/* ============================================================
   05 MOTION ACCESSIBILITY DEMO
============================================================ */

let reducedMotionDemoEnabled = false;
let motionTimer = null;
const prefersReducedMotionQuery = window.matchMedia
    ? window.matchMedia("(prefers-reduced-motion: reduce)")
    : null;


function resetMotionObject() {
    if (!motionObject || !motionStage) {
        return;
    }

    motionObject.classList.remove("run");
    motionStage.classList.remove("normal-motion", "reduced-motion");

    /* Force reflow so repeated demonstrations restart cleanly */
    void motionObject.offsetWidth;
}


if (motionModeToggle && motionModeTitle && motionModeDescription) {
    motionModeToggle.addEventListener("click", () => {
        reducedMotionDemoEnabled = !reducedMotionDemoEnabled;

        motionModeToggle.setAttribute(
            "aria-pressed",
            String(reducedMotionDemoEnabled)
        );

        resetMotionObject();

        if (reducedMotionDemoEnabled) {
            motionModeTitle.textContent = "Reduced Motion";
            motionModeDescription.textContent =
                "The same result is shown with little or no movement.";
            motionModeToggle.textContent = "Use Normal Motion";
            if (motionStatus) {
                motionStatus.textContent =
                    "Reduced motion selected. Run the demonstration to compare.";
            }
        } else {
            motionModeTitle.textContent = "Normal Motion";
            motionModeDescription.textContent =
                "The demonstration uses a visible sliding animation.";
            motionModeToggle.textContent = "Use Reduced Motion";
            if (motionStatus) {
                motionStatus.textContent =
                    "Normal motion selected. Run the demonstration to compare.";
            }
        }
    });
}

if (runMotionDemo && motionStage && motionObject) {
    runMotionDemo.addEventListener("click", () => {
        if (motionTimer) {
            clearTimeout(motionTimer);
        }

        resetMotionObject();

        const osPrefersReduced = Boolean(
            prefersReducedMotionQuery && prefersReducedMotionQuery.matches
        );

        if (reducedMotionDemoEnabled || osPrefersReduced) {
            motionStage.classList.add("reduced-motion");
            motionObject.classList.add("run");

            if (motionStatus) {
                motionStatus.textContent = osPrefersReduced && !reducedMotionDemoEnabled
                    ? "Your system prefers reduced motion, so movement was automatically minimized."
                    : "Reduced motion: the card reached the same destination without the long sliding animation.";
            }
            return;
        }

        motionStage.classList.add("normal-motion");
        motionObject.classList.add("run");

        if (motionStatus) {
            motionStatus.textContent =
                "Normal motion: the card is moving across the interface.";
        }

        motionTimer = setTimeout(() => {
            if (motionStatus) {
                motionStatus.textContent =
                    "Normal motion complete. The card used sliding, scaling, and small rotation effects.";
            }
        }, 1700);
    });
}


/* ============================================================
   06 ETHICAL ACCESSIBILITY DEMO
============================================================ */

const exploredEthicalTargets = new Set();


function updateEthicalProgress() {
    if (ethicalProgress) {
        ethicalProgress.textContent =
            `Explored: ${exploredEthicalTargets.size} of ${ethicalButtons.length} scenarios`;
    }

    if (ethicalToggleAll && ethicalButtons.length > 0) {
        const allOpen = Array.from(ethicalButtons).every(
            (btn) => btn.getAttribute("aria-expanded") === "true"
        );
        ethicalToggleAll.setAttribute("aria-pressed", String(allOpen));
        ethicalToggleAll.textContent = allOpen
            ? "Hide All Explanations"
            : "Show All Explanations";
    }
}


function setEthicalCardExpanded(button, shouldExpand) {
    const targetId = button.dataset.target;
    if (!targetId) {
        return;
    }

    const explanation = document.getElementById(targetId);
    if (!explanation) {
        return;
    }

    explanation.hidden = !shouldExpand;
    button.setAttribute("aria-expanded", String(shouldExpand));
    button.textContent = shouldExpand
        ? "Hide Explanation"
        : "Why does this matter?";

    if (shouldExpand) {
        exploredEthicalTargets.add(targetId);
    }
}


ethicalButtons.forEach((button) => {
    button.addEventListener("click", () => {
        const isCurrentlyExpanded = button.getAttribute("aria-expanded") === "true";
        setEthicalCardExpanded(button, !isCurrentlyExpanded);
        updateEthicalProgress();
    });
});

if (ethicalToggleAll) {
    ethicalToggleAll.addEventListener("click", () => {
        const shouldOpenAll = ethicalToggleAll.getAttribute("aria-pressed") !== "true";
        ethicalButtons.forEach((button) => setEthicalCardExpanded(button, shouldOpenAll));
        updateEthicalProgress();
    });
}

updateEthicalProgress();


/* ============================================================
   WCAG / POUR QUICK KNOWLEDGE CHECK
============================================================ */

function updateQuizScore() {
    if (!quizScoreElement || quizItems.length === 0) {
        return;
    }

    let answered = 0;
    let correct = 0;

    quizItems.forEach((item) => {
        const state = item.dataset.state;
        if (state === "correct") {
            answered += 1;
            correct += 1;
        } else if (state === "wrong") {
            answered += 1;
        }
    });

    quizScoreElement.textContent =
        `Score: ${correct} / ${quizItems.length} correct (${answered} / ${quizItems.length} answered)`;
}

quizItems.forEach((item) => {
    const correctAnswer = item.dataset.answer;
    const options = item.querySelectorAll(".quiz-option");
    const feedback = item.querySelector(".quiz-feedback");

    options.forEach((optionButton) => {
        optionButton.addEventListener("click", () => {
            const chosen = optionButton.dataset.choice;
            const isCorrect = chosen === correctAnswer;

            options.forEach((btn) => {
                btn.classList.remove("is-correct", "is-wrong");
                btn.setAttribute("aria-pressed", String(btn === optionButton));
            });

            optionButton.classList.add(isCorrect ? "is-correct" : "is-wrong");
            item.dataset.state = isCorrect ? "correct" : "wrong";

            if (feedback) {
                feedback.classList.toggle("is-correct", isCorrect);
                feedback.classList.toggle("is-wrong", !isCorrect);
                feedback.textContent = isCorrect
                    ? `Correct! This relates to ${correctAnswer}.`
                    : `Not quite — think about which principle covers this barrier (try again).`;
            }

            updateQuizScore();
        });
    });
});

updateQuizScore();


/* ============================================================
   ACCESSIBILITY SETTINGS
============================================================ */

let currentTextSize = Number(loadLocal(TEXT_SIZE_KEY, DEFAULT_TEXT_SIZE));

if (
    Number.isNaN(currentTextSize) ||
    currentTextSize < MIN_TEXT_SIZE ||
    currentTextSize > MAX_TEXT_SIZE
) {
    currentTextSize = DEFAULT_TEXT_SIZE;
}


function applyTextSize() {
    document.documentElement.style.fontSize = `${currentTextSize}%`;

    if (textSizeValue) {
        textSizeValue.textContent = `${currentTextSize}%`;
    }

    if (decreaseTextButton) {
        decreaseTextButton.disabled = currentTextSize <= MIN_TEXT_SIZE;
    }

    if (increaseTextButton) {
        increaseTextButton.disabled = currentTextSize >= MAX_TEXT_SIZE;
    }
}


let settingsStatusTimer = null;

function showSettingsStatus(message) {
    if (!settingsStatus) {
        return;
    }

    settingsStatus.textContent = message;

    if (settingsStatusTimer) {
        clearTimeout(settingsStatusTimer);
    }

    settingsStatusTimer = setTimeout(() => {
        settingsStatus.textContent = "";
    }, 3500);
}


if (decreaseTextButton) {
    decreaseTextButton.addEventListener("click", () => {
        currentTextSize = Math.max(MIN_TEXT_SIZE, currentTextSize - TEXT_SIZE_STEP);
        applyTextSize();
        saveLocal(TEXT_SIZE_KEY, currentTextSize);
        showSettingsStatus(`Text size changed to ${currentTextSize}%.`);
    });
}

if (increaseTextButton) {
    increaseTextButton.addEventListener("click", () => {
        currentTextSize = Math.min(MAX_TEXT_SIZE, currentTextSize + TEXT_SIZE_STEP);
        applyTextSize();
        saveLocal(TEXT_SIZE_KEY, currentTextSize);
        showSettingsStatus(`Text size changed to ${currentTextSize}%.`);
    });
}


const TOGGLE_SETTINGS = [
    {
        input: contrastToggle,
        className: "high-contrast",
        storageKey: CONTRAST_KEY,
        enabledMessage: "High contrast enabled.",
        disabledMessage: "High contrast disabled."
    },
    {
        input: spacingToggle,
        className: "readable-spacing",
        storageKey: SPACING_KEY,
        enabledMessage: "Readable text spacing enabled.",
        disabledMessage: "Readable text spacing disabled."
    },
    {
        input: underlineLinksToggle,
        className: "underline-links",
        storageKey: UNDERLINE_LINKS_KEY,
        enabledMessage: "Link underlines enabled.",
        disabledMessage: "Link underlines reset to default."
    }
];


function applyBodySetting(setting, enabled) {
    body.classList.toggle(setting.className, enabled);
    if (setting.input) {
        setting.input.checked = enabled;
    }
}


TOGGLE_SETTINGS.forEach((setting) => {
    if (!setting.input) {
        return;
    }

    setting.input.addEventListener("change", () => {
        const enabled = setting.input.checked;
        applyBodySetting(setting, enabled);
        saveLocal(setting.storageKey, enabled);
        showSettingsStatus(
            enabled ? setting.enabledMessage : setting.disabledMessage
        );
    });
});

if (resetSettingsButton) {
    resetSettingsButton.addEventListener("click", () => {
        currentTextSize = DEFAULT_TEXT_SIZE;
        applyTextSize();
        removeLocal(TEXT_SIZE_KEY);

        TOGGLE_SETTINGS.forEach((setting) => {
            applyBodySetting(setting, false);
            removeLocal(setting.storageKey);
        });

        showSettingsStatus("Accessibility settings reset.");
    });
}


function initializeSettings() {
    applyTextSize();

    TOGGLE_SETTINGS.forEach((setting) => {
        const saved = Boolean(loadLocal(setting.storageKey, false));
        applyBodySetting(setting, saved);
    });
}

initializeSettings();


/* ============================================================
   MOBILE DESIGN SIMULATOR, THUMB ZONE, REFLOW & INPUTS
============================================================ */

let currentTouchSize = "accessible";
let tapCounter = 0;
let phoneToastTimer = null;


function updateViewportReadout() {
    if (!viewportWidthReadout) {
        return;
    }

    const width = window.innerWidth;
    const breakpointLabel = width <= 650
        ? "Mobile"
        : width <= 850
            ? "Compact / Tablet"
            : "Desktop";

    viewportWidthReadout.textContent = `${width} px (${breakpointLabel})`;
}

window.addEventListener("resize", updateViewportReadout);
updateViewportReadout();

previewLayoutButtons.forEach((button) => {
    button.addEventListener("click", () => {
        const chosen = button.dataset.previewLayout;
        const layout = chosen === "desktop" || chosen === "tablet" ? chosen : "mobile";
        setButtonSelection(previewLayoutButtons, button);

        if (deviceMockup) {
            deviceMockup.dataset.layout = layout;
        }

        if (layout === "desktop" && phoneMiniDrawer && phoneNavChip) {
            phoneMiniDrawer.hidden = true;
            phoneNavChip.setAttribute("aria-expanded", "false");
        }

        if (deviceFeedback) {
            const messages = {
                mobile: "Previewing 1-column mobile layout (375 px) with collapsible menu button.",
                tablet: "Previewing 2-column tablet layout (768 px) with collapsible menu button.",
                desktop: "Previewing 2-column desktop layout with inline navigation links."
            };
            deviceFeedback.textContent = messages[layout];
        }
    });
});

if (phoneNavChip && phoneMiniDrawer) {
    phoneNavChip.addEventListener("click", () => {
        const willOpen = phoneMiniDrawer.hidden;
        phoneMiniDrawer.hidden = !willOpen;
        phoneNavChip.setAttribute("aria-expanded", String(willOpen));

        if (deviceFeedback) {
            deviceFeedback.textContent = willOpen
                ? "Opened mobile navigation drawer inside the preview."
                : "Closed mobile navigation drawer inside the preview.";
        }
    });
}

touchTargetButtons.forEach((button) => {
    button.addEventListener("click", () => {
        currentTouchSize = button.dataset.touchSize === "small" ? "small" : "accessible";
        setButtonSelection(touchTargetButtons, button);

        if (phoneTestAction) {
            phoneTestAction.classList.toggle("touch-small", currentTouchSize === "small");
            phoneTestAction.classList.toggle("touch-accessible", currentTouchSize === "accessible");
        }

        if (deviceFeedback) {
            deviceFeedback.textContent = currentTouchSize === "small"
                ? "Switched to 24×24 px small target. Try tapping Save & Continue inside the preview."
                : "Switched to 48×48 px touch-friendly target. Try tapping Save & Continue inside the preview.";
        }
    });
});

if (phoneTestAction) {
    phoneTestAction.addEventListener("click", () => {
        tapCounter += 1;

        if (phoneToast) {
            phoneToast.hidden = false;
            phoneToast.textContent = `✓ Saved cleanly (tap #${tapCounter})`;

            if (phoneToastTimer) {
                clearTimeout(phoneToastTimer);
            }
            phoneToastTimer = setTimeout(() => {
                phoneToast.hidden = true;
            }, 3000);
        }

        if (deviceFeedback) {
            deviceFeedback.textContent = currentTouchSize === "small"
                ? `Tap #${tapCounter} on 24×24 px target — system feedback shown, though small targets are easy to miss.`
                : `Tap #${tapCounter} on 48×48 px target — comfortable hit area with immediate visual confirmation.`;
        }
    });
}


/* Thumb Zone & Ergonomics Lab */

let currentThumbHand = "right";

const THUMB_ZONE_MAP = {
    right: {
        "top-left": "Hard",
        "top-right": "Stretch",
        "middle": "Stretch",
        "bottom-left": "Stretch",
        "bottom-center": "Easy",
        "bottom-right": "Easy"
    },
    left: {
        "top-left": "Stretch",
        "top-right": "Hard",
        "middle": "Stretch",
        "bottom-left": "Easy",
        "bottom-center": "Easy",
        "bottom-right": "Stretch"
    },
    both: {
        "top-left": "Hard",
        "top-right": "Hard",
        "middle": "Stretch",
        "bottom-left": "Easy",
        "bottom-center": "Easy",
        "bottom-right": "Easy"
    }
};

const ZONE_REASON = {
    Easy: "inside the natural thumb arc — comfortable with no hand adjustment.",
    Stretch: "in the stretch zone — reachable, though slightly awkward for repeated taps.",
    Hard: "in the hard-to-reach corner — often forces users to shift their grip or use a second hand."
};

thumbHandButtons.forEach((button) => {
    button.addEventListener("click", () => {
        const hand = button.dataset.thumbHand;
        currentThumbHand = hand === "left" || hand === "both" ? hand : "right";
        setButtonSelection(thumbHandButtons, button);

        if (thumbPhone) {
            thumbPhone.dataset.hand = currentThumbHand;
        }

        if (thumbZoneStatus) {
            const labels = {
                right: "Right-handed grip active: bottom-right and bottom-center stay in the Easy zone.",
                left: "Left-handed grip active: bottom-left and bottom-center stay in the Easy zone.",
                both: "Two-handed grip active: the lower half of the screen is Easy, while top corners still stretch."
            };
            thumbZoneStatus.textContent = labels[currentThumbHand];
        }
    });
});

thumbPlacementButtons.forEach((button) => {
    button.addEventListener("click", () => {
        const placement = button.dataset.actionPlacement === "top" ? "top" : "bottom";
        setButtonSelection(thumbPlacementButtons, button);

        if (thumbPhone) {
            thumbPhone.dataset.placement = placement;
        }

        const isTop = placement === "top";
        if (thumbTopSave) {
            thumbTopSave.hidden = !isTop;
        }
        if (thumbTopInfo) {
            thumbTopInfo.hidden = isTop;
        }
        if (thumbBottomSave) {
            thumbBottomSave.hidden = isTop;
        }

        if (thumbZoneStatus) {
            thumbZoneStatus.textContent = isTop
                ? "Primary Save action moved to the top-right corner — tap it to compare reachability."
                : "Primary Save action placed in the bottom bar — tap it to compare reachability.";
        }
    });
});

thumbUiButtons.forEach((button) => {
    button.addEventListener("click", () => {
        const pos = button.dataset.controlPos || "middle";
        const name = button.dataset.controlName || "Control";
        const zone = (THUMB_ZONE_MAP[currentThumbHand] && THUMB_ZONE_MAP[currentThumbHand][pos]) || "Stretch";
        const handLabel = currentThumbHand === "both" ? "two-handed use" : `${currentThumbHand}-handed use`;

        if (thumbZoneStatus) {
            thumbZoneStatus.textContent =
                `${name} (${zone} zone): for ${handLabel}, this control sits ${ZONE_REASON[zone]}`;
        }
    });
});


/* Content Reflow Lab */

reflowModeButtons.forEach((button) => {
    button.addEventListener("click", () => {
        const isResponsive = button.dataset.reflowMode !== "fixed";
        setButtonSelection(reflowModeButtons, button);

        if (reflowViewport) {
            reflowViewport.classList.toggle("is-responsive", isResponsive);
            reflowViewport.scrollLeft = 0;
        }

        if (reflowStatus) {
            reflowStatus.textContent = isResponsive
                ? "Responsive Reflow active: content fits inside the narrow viewport with zero horizontal scrolling."
                : "Fixed Width active (430 px content in 275 px viewport): notice the horizontal scrollbar needed to read.";
        }
    });
});


/* Mobile Inputs & Virtual Keyboard Lab */

let currentMobileInputMode = "optimized";

mobileInputModeButtons.forEach((button) => {
    button.addEventListener("click", () => {
        currentMobileInputMode = button.dataset.inputMode === "poor" ? "poor" : "optimized";
        const isOptimized = currentMobileInputMode === "optimized";
        setButtonSelection(mobileInputModeButtons, button);

        if (mobileInputSandbox) {
            mobileInputSandbox.classList.toggle("is-optimized", isOptimized);
            mobileInputSandbox.classList.toggle("is-poor", !isOptimized);
        }

        if (demoMobileEmail) {
            demoMobileEmail.type = isOptimized ? "email" : "text";
            demoMobileEmail.setAttribute("inputmode", isOptimized ? "email" : "text");
        }

        if (demoMobilePin) {
            demoMobilePin.setAttribute("inputmode", isOptimized ? "numeric" : "text");
        }

        if (mobileInputStatus) {
            mobileInputStatus.textContent = isOptimized
                ? "Optimized mode: 48 px tall inputs, 16 px font, type=\"email\" and inputmode=\"numeric\" enabled."
                : "Poor mode: cramped 30 px inputs at 12 px font using generic text keyboards (may trigger auto-zoom on mobile).";
        }
    });
});

if (demoMobileEmail) {
    demoMobileEmail.addEventListener("focus", () => {
        if (!mobileInputStatus) {
            return;
        }

        mobileInputStatus.textContent = currentMobileInputMode === "optimized"
            ? "Email field focused: type=\"email\" opens an email keypad with @ and .com shortcuts; 16 px text avoids zoom."
            : "Email field focused (poor mode): generic type=\"text\" hides @ shortcuts and 12 px text is cramped to tap.";
    });
}

if (demoMobilePin) {
    demoMobilePin.addEventListener("focus", () => {
        if (!mobileInputStatus) {
            return;
        }

        mobileInputStatus.textContent = currentMobileInputMode === "optimized"
            ? "Code field focused: inputmode=\"numeric\" opens a clean number pad for fast one-handed entry."
            : "Code field focused (poor mode): inputmode=\"text\" forces the user to switch keyboards to type digits.";
    });
}


/* ============================================================
   FEEDBACK FORM & LOCAL EVALUATION DATA
============================================================ */

function getSavedFeedback() {
    const feedback = loadLocal(FEEDBACK_KEY, []);
    return Array.isArray(feedback) ? feedback : [];
}


function setFeedbackStatus(message, isError = false) {
    if (!feedbackStatus) {
        return;
    }

    feedbackStatus.textContent = message;
    feedbackStatus.classList.toggle("is-error", isError);
}


function clearFieldInvalidStates() {
    if (feedbackCategory) {
        feedbackCategory.removeAttribute("aria-invalid");
    }
    if (feedbackMessage) {
        feedbackMessage.removeAttribute("aria-invalid");
    }
    if (feedbackRatingGroup) {
        feedbackRatingGroup.removeAttribute("aria-invalid");
    }
}


if (feedbackCategory) {
    feedbackCategory.addEventListener("change", () => {
        feedbackCategory.removeAttribute("aria-invalid");
    });
}

if (feedbackMessage) {
    feedbackMessage.addEventListener("input", () => {
        feedbackMessage.removeAttribute("aria-invalid");
    });
}

document.querySelectorAll('input[name="rating"]').forEach((radio) => {
    radio.addEventListener("change", () => {
        if (feedbackRatingGroup) {
            feedbackRatingGroup.removeAttribute("aria-invalid");
        }
    });
});


function hideClearConfirmation() {
    if (clearConfirmBanner) {
        clearConfirmBanner.hidden = true;
    }
}


function renderFeedback() {
    if (!savedFeedbackContainer || !savedFeedbackSection) {
        return;
    }

    const feedbackItems = getSavedFeedback();
    savedFeedbackContainer.innerHTML = "";
    hideClearConfirmation();

    if (feedbackItems.length === 0) {
        savedFeedbackSection.hidden = true;
        return;
    }

    savedFeedbackSection.hidden = false;

    if (savedFeedbackSummary) {
        const total = feedbackItems.length;
        const avg = (
            feedbackItems.reduce((sum, item) => sum + Number(item.rating || 0), 0) / total
        ).toFixed(1);
        const noun = total === 1 ? "entry" : "entries";
        savedFeedbackSummary.textContent =
            `${total} ${noun} saved locally • Average ease-of-use rating: ${avg} / 5`;
    }

    feedbackItems
        .slice()
        .reverse()
        .forEach((item, reversedIndex) => {
            const originalIndex = feedbackItems.length - 1 - reversedIndex;
            const authorName = item.name || "Anonymous";

            const card = document.createElement("article");
            card.className = "feedback-item";

            const header = document.createElement("div");
            header.className = "feedback-item-header";

            const person = createTextElement("strong", authorName);

            const meta = document.createElement("div");
            meta.className = "feedback-item-meta";

            const rating = createTextElement("span", `${item.rating}/5`);

            const deleteButton = createTextElement(
                "button",
                "Delete",
                "button secondary-button feedback-delete-btn"
            );
            deleteButton.type = "button";
            deleteButton.setAttribute(
                "aria-label",
                `Delete feedback from ${authorName}`
            );
            deleteButton.addEventListener("click", () => {
                const updated = getSavedFeedback();
                updated.splice(originalIndex, 1);
                saveLocal(FEEDBACK_KEY, updated);
                renderFeedback();
                setFeedbackStatus("Selected feedback entry was removed.");
            });

            meta.append(rating, deleteButton);
            header.append(person, meta);

            const category = createTextElement("p", `Category: ${item.category}`);
            const message = createTextElement("p", item.message);
            const date = createTextElement("small", item.date);

            card.append(header, category, message, date);
            savedFeedbackContainer.appendChild(card);
        });
}


if (feedbackForm) {
    feedbackForm.addEventListener("submit", (event) => {
        event.preventDefault();
        clearFieldInvalidStates();

        const formData = new FormData(feedbackForm);
        const name = String(formData.get("name") || "").trim();
        const category = String(formData.get("category") || "").trim();
        const rating = String(formData.get("rating") || "").trim();
        const message = String(formData.get("message") || "").trim();

        if (!category) {
            if (feedbackCategory) {
                feedbackCategory.setAttribute("aria-invalid", "true");
                feedbackCategory.focus();
            }
            setFeedbackStatus("Please choose a feedback category before saving.", true);
            return;
        }

        if (!rating) {
            if (feedbackRatingGroup) {
                feedbackRatingGroup.setAttribute("aria-invalid", "true");
            }
            const firstRating = feedbackForm.querySelector('input[name="rating"]');
            if (firstRating) {
                firstRating.focus();
            }
            setFeedbackStatus("Please select an ease-of-use rating from 1 to 5.", true);
            return;
        }

        if (!message) {
            if (feedbackMessage) {
                feedbackMessage.setAttribute("aria-invalid", "true");
                feedbackMessage.focus();
            }
            setFeedbackStatus("Please enter your comments or suggestions.", true);
            return;
        }

        const feedbackItems = getSavedFeedback();
        feedbackItems.push({
            name,
            category,
            rating,
            message,
            date: new Date().toLocaleString()
        });

        const saved = saveLocal(FEEDBACK_KEY, feedbackItems);
        if (!saved) {
            setFeedbackStatus("The browser could not save the feedback.", true);
            return;
        }

        feedbackForm.reset();
        clearFieldInvalidStates();
        setFeedbackStatus(
            "Thank you. Your prototype feedback was saved in this browser.",
            false
        );
        renderFeedback();
    });
}

if (exportFeedbackButton) {
    exportFeedbackButton.addEventListener("click", () => {
        const feedbackItems = getSavedFeedback();
        if (feedbackItems.length === 0) {
            return;
        }

        const blob = new Blob(
            [JSON.stringify(feedbackItems, null, 2)],
            { type: "application/json" }
        );
        const url = URL.createObjectURL(blob);
        const anchor = document.createElement("a");
        anchor.href = url;
        anchor.download = "interactable-feedback.json";
        document.body.appendChild(anchor);
        anchor.click();
        anchor.remove();
        URL.revokeObjectURL(url);

        setFeedbackStatus("Feedback exported as interactable-feedback.json.", false);
    });
}

if (clearFeedbackButton) {
    clearFeedbackButton.addEventListener("click", () => {
        if (clearConfirmBanner) {
            clearConfirmBanner.hidden = false;
            if (confirmClearFeedbackButton) {
                confirmClearFeedbackButton.focus();
            }
        }
    });
}

if (cancelClearFeedbackButton) {
    cancelClearFeedbackButton.addEventListener("click", () => {
        hideClearConfirmation();
        if (clearFeedbackButton) {
            clearFeedbackButton.focus();
        }
    });
}

if (confirmClearFeedbackButton) {
    confirmClearFeedbackButton.addEventListener("click", () => {
        removeLocal(FEEDBACK_KEY);
        renderFeedback();
        setFeedbackStatus("Saved feedback was cleared.", false);
    });
}

renderFeedback();


/* ============================================================
   FOOTER YEAR
============================================================ */

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}
