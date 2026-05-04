function initSplash() {
  const screen = document.querySelector(".screen.splash");
  if (!screen) return;

  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      screen.classList.add("is-ready");
    });
  });

  setTimeout(() => {
    window.location.href = "login-screen.html";
  }, 2600);
}

function setFieldError(inputWrap, helperEl, message) {
  if (!inputWrap || !helperEl) return;
  const shouldShow = Boolean(message);
  inputWrap.classList.toggle("error", shouldShow);
  helperEl.textContent = message || "";
  helperEl.classList.toggle("is-visible", shouldShow);
}

function validateEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function setLoading(submitButton, submitText, loadingText) {
  submitButton?.classList.add("is-loading");
  submitButton?.setAttribute("disabled", "true");
  if (submitText) submitText.textContent = loadingText;
}

function clearLoading(submitButton, submitText, defaultText) {
  submitButton?.classList.remove("is-loading");
  submitButton?.removeAttribute("disabled");
  if (submitText) submitText.textContent = defaultText;
}

function triggerShake(screen) {
  screen?.classList.remove("shake");
  void screen?.offsetWidth;
  screen?.classList.add("shake");
}

function initLoginForm(form) {
  const screen = document.querySelector(".screen");
  const emailInput = form.querySelector("[data-email]");
  const passwordInput = form.querySelector("[data-password]");
  const emailWrap = form.querySelector("[data-email-wrap]");
  const passwordWrap = form.querySelector("[data-password-wrap]");
  const emailHelper = form.querySelector("[data-email-error]");
  const passwordHelper = form.querySelector("[data-password-error]");
  const submitButton = form.querySelector("[data-submit]");
  const submitText = form.querySelector("[data-submit-text]");
  const togglePassword = form.querySelector("[data-toggle-password]");

  const VALID_PASS = "123456";

  const clearErrors = () => {
    setFieldError(emailWrap, emailHelper, "");
    setFieldError(passwordWrap, passwordHelper, "");
  };

  emailInput?.addEventListener("input", () => {
    if (emailWrap?.classList.contains("error")) setFieldError(emailWrap, emailHelper, "");
  });

  passwordInput?.addEventListener("input", () => {
    if (passwordWrap?.classList.contains("error")) setFieldError(passwordWrap, passwordHelper, "");
  });

  togglePassword?.addEventListener("click", () => {
    if (!passwordInput) return;
    passwordInput.type = passwordInput.type === "password" ? "text" : "password";
  });

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    clearErrors();

    setLoading(submitButton, submitText, "Signing In");
    await new Promise((resolve) => setTimeout(resolve, 700));

    const emailValue = emailInput?.value.trim() || "";
    const passwordValue = passwordInput?.value || "";
    let hasError = false;

    if (!validateEmail(emailValue)) {
      hasError = true;
      setFieldError(emailWrap, emailHelper, "Please enter a valid email address.");
    }

    if (passwordValue !== VALID_PASS) {
      hasError = true;
      setFieldError(passwordWrap, passwordHelper, "Password should be 123456.");
    }

    clearLoading(submitButton, submitText, "Sign In");

    if (hasError) {
      triggerShake(screen);
      return;
    }

    submitButton?.classList.add("is-success");
    if (submitText) submitText.textContent = "Signed In";
    await new Promise((resolve) => setTimeout(resolve, 700));
    window.location.href = "marketplace-screen.html";
  });
}

function initForgotForm(form) {
  const screen = document.querySelector(".screen");
  const emailInput = form.querySelector("[data-email]");
  const emailWrap = form.querySelector("[data-email-wrap]");
  const emailHelper = form.querySelector("[data-email-error]");
  const submitButton = form.querySelector("[data-submit]");
  const submitText = form.querySelector("[data-submit-text]");

  emailInput?.addEventListener("input", () => {
    if (emailWrap?.classList.contains("error")) setFieldError(emailWrap, emailHelper, "");
  });

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    setFieldError(emailWrap, emailHelper, "");

    setLoading(submitButton, submitText, "Sending");
    await new Promise((resolve) => setTimeout(resolve, 700));

    const emailValue = emailInput?.value.trim() || "";
    if (!validateEmail(emailValue)) {
      clearLoading(submitButton, submitText, "Send Reset Link");
      setFieldError(emailWrap, emailHelper, "Please enter a valid email address.");
      triggerShake(screen);
      return;
    }

    clearLoading(submitButton, submitText, "Send Reset Link");
    submitButton?.classList.add("is-success");
    if (submitText) submitText.textContent = "Email Sent";
    await new Promise((resolve) => setTimeout(resolve, 1100));
    window.location.href = `check-email-screen.html?email=${encodeURIComponent(emailValue)}`;
  });
}

function initCheckEmailScreen() {
  const emailValueEl = document.querySelector("[data-email-value]");
  if (!emailValueEl) return;
  const params = new URLSearchParams(window.location.search);
  const email = params.get("email");
  if (email && validateEmail(email)) {
    emailValueEl.textContent = email;
  }
}

function initMarketplacePopups() {
  const screen = document.querySelector(".marketplace-screen");
  if (!screen) return;

  const backdrop = screen.querySelector("[data-market-backdrop]");
  const modals = screen.querySelectorAll("[data-market-modal]");
  const openButtons = screen.querySelectorAll("[data-open-popup]");
  const closeButtons = screen.querySelectorAll("[data-close-modal]");

  const closeAll = () => {
    screen.classList.remove("popup-open");
    modals.forEach((modal) => modal.classList.remove("is-open"));
  };

  const openModal = (type) => {
    screen.classList.add("popup-open");
    modals.forEach((modal) => {
      const isMatch = modal.getAttribute("data-market-modal") === type;
      modal.classList.toggle("is-open", isMatch);
    });
    if (window.lucide?.createIcons) {
      window.lucide.createIcons();
    }
  };

  openButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const type = button.getAttribute("data-open-popup");
      if (!type) return;
      openModal(type);
    });
  });

  closeButtons.forEach((button) => {
    button.addEventListener("click", closeAll);
  });

  backdrop?.addEventListener("click", closeAll);

  screen.addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof HTMLElement)) return;

    const incType = target.getAttribute("data-qty-inc");
    const decType = target.getAttribute("data-qty-dec");
    const controlType = incType || decType;
    if (!controlType) return;

    const valueEl = screen.querySelector(`[data-qty-target="${controlType}"]`);
    if (!valueEl) return;

    const current = Number(valueEl.textContent || "1");
    const next = incType ? Math.min(8000, current + 1) : Math.max(1, current - 1);
    valueEl.textContent = String(next);
  });
}

function initMyStoreTabs() {
  const screen = document.querySelector(".my-store-screen");
  if (!screen) return;
  const tabs = screen.querySelectorAll("[data-store-tab]");
  const panels = screen.querySelectorAll("[data-store-panel]");

  const activateTab = (target) => {
    tabs.forEach((tab) => {
      const active = tab.getAttribute("data-store-tab") === target;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-selected", active ? "true" : "false");
    });
    panels.forEach((panel) => {
      panel.classList.toggle("is-active", panel.getAttribute("data-store-panel") === target);
    });
  };

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const target = tab.getAttribute("data-store-tab");
      if (!target) return;
      activateTab(target);
    });
  });
}

function initFaq() {
  const screen = document.querySelector(".faq-list");
  if (!screen) return;
  const cards = screen.querySelectorAll(".faq-card");
  const triggers = screen.querySelectorAll("[data-faq-trigger]");
  triggers.forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const card = trigger.closest(".faq-card");
      if (!card) return;
      const open = card.classList.contains("is-open");
      cards.forEach((item) => item.classList.remove("is-open"));
      if (!open) card.classList.add("is-open");
    });
  });
}

function initContactForm(form) {
  const screen = document.querySelector(".screen");
  const nameInput = form.querySelector("[data-contact-name]");
  const emailInput = form.querySelector("[data-contact-email]");
  const phoneInput = form.querySelector("[data-contact-phone]");
  const messageInput = form.querySelector("[data-contact-message]");
  const submitButton = form.querySelector("[data-submit]");
  const submitText = form.querySelector("[data-submit-text]");

  const nameWrap = form.querySelector("[data-contact-name-wrap]");
  const emailWrap = form.querySelector("[data-contact-email-wrap]");
  const phoneWrap = form.querySelector("[data-contact-phone-wrap]");
  const messageWrap = form.querySelector("[data-contact-message-wrap]");

  const nameError = form.querySelector("[data-contact-name-error]");
  const emailError = form.querySelector("[data-contact-email-error]");
  const phoneError = form.querySelector("[data-contact-phone-error]");
  const messageError = form.querySelector("[data-contact-message-error]");

  const setContactError = (wrap, helper, message) => {
    if (!wrap || !helper) return;
    const show = Boolean(message);
    wrap.classList.toggle("error", show);
    helper.textContent = message || "";
    helper.classList.toggle("is-visible", show);
  };

  const clearErrors = () => {
    setContactError(nameWrap, nameError, "");
    setContactError(emailWrap, emailError, "");
    setContactError(phoneWrap, phoneError, "");
    setContactError(messageWrap, messageError, "");
  };

  nameInput?.addEventListener("input", () => setContactError(nameWrap, nameError, ""));
  emailInput?.addEventListener("input", () => setContactError(emailWrap, emailError, ""));
  phoneInput?.addEventListener("input", () => setContactError(phoneWrap, phoneError, ""));
  messageInput?.addEventListener("input", () => setContactError(messageWrap, messageError, ""));

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    clearErrors();
    setLoading(submitButton, submitText, "Submitting");
    await new Promise((resolve) => setTimeout(resolve, 700));

    const name = nameInput?.value.trim() || "";
    const email = emailInput?.value.trim() || "";
    const phone = phoneInput?.value.trim() || "";
    const message = messageInput?.value.trim() || "";

    let hasError = false;
    if (name.length < 2) {
      hasError = true;
      setContactError(nameWrap, nameError, "Please enter your name.");
    }
    if (!validateEmail(email)) {
      hasError = true;
      setContactError(emailWrap, emailError, "Please enter a valid email address.");
    }
    if (phone.replace(/\D/g, "").length < 10) {
      hasError = true;
      setContactError(phoneWrap, phoneError, "Please enter a valid phone number.");
    }
    if (message.length < 10) {
      hasError = true;
      setContactError(messageWrap, messageError, "Message should be at least 10 characters.");
    }

    clearLoading(submitButton, submitText, "Submit");
    if (hasError) {
      triggerShake(screen);
      return;
    }

    submitButton?.classList.add("is-success");
    if (submitText) submitText.textContent = "Submitted";
    await new Promise((resolve) => setTimeout(resolve, 900));
    form.reset();
    if (nameInput) nameInput.value = "John Doe";
    if (emailInput) emailInput.value = "john.doe@gmail.com";
    if (phoneInput) phoneInput.value = "+1 0123456789";
    submitButton?.classList.remove("is-success");
    if (submitText) submitText.textContent = "Submit";
  });
}

function initSignupForm(form) {
  const screen = document.querySelector(".screen");
  const nameInput = form.querySelector("[data-name]");
  const emailInput = form.querySelector("[data-email]");
  const phoneInput = form.querySelector("[data-phone]");
  const passwordInput = form.querySelector("[data-password]");
  const confirmInput = form.querySelector("[data-confirm-password]");
  const termsInput = form.querySelector("[data-terms]");
  const submitButton = form.querySelector("[data-submit]");
  const submitText = form.querySelector("[data-submit-text]");

  const nameWrap = form.querySelector("[data-name-wrap]");
  const emailWrap = form.querySelector("[data-email-wrap]");
  const phoneWrap = form.querySelector("[data-phone-wrap]");
  const passwordWrap = form.querySelector("[data-password-wrap]");
  const confirmWrap = form.querySelector("[data-confirm-wrap]");
  const termsWrap = form.querySelector("[data-terms-wrap]");

  const nameError = form.querySelector("[data-name-error]");
  const emailError = form.querySelector("[data-email-error]");
  const phoneError = form.querySelector("[data-phone-error]");
  const passwordError = form.querySelector("[data-password-error]");
  const confirmError = form.querySelector("[data-confirm-error]");
  const termsError = form.querySelector("[data-terms-error]");

  const clearAll = () => {
    setFieldError(nameWrap, nameError, "");
    setFieldError(emailWrap, emailError, "");
    setFieldError(phoneWrap, phoneError, "");
    setFieldError(passwordWrap, passwordError, "");
    setFieldError(confirmWrap, confirmError, "");
    if (termsError) {
      termsError.textContent = "";
      termsError.classList.remove("is-visible");
    }
    termsWrap?.classList.remove("error");
  };

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    clearAll();
    setLoading(submitButton, submitText, "Creating");
    await new Promise((resolve) => setTimeout(resolve, 700));

    let hasError = false;
    const name = nameInput?.value.trim() || "";
    const email = emailInput?.value.trim() || "";
    const phone = phoneInput?.value.trim() || "";
    const pass = passwordInput?.value || "";
    const confirm = confirmInput?.value || "";

    if (name.length < 2) {
      hasError = true;
      setFieldError(nameWrap, nameError, "Please enter your full name.");
    }
    if (!validateEmail(email)) {
      hasError = true;
      setFieldError(emailWrap, emailError, "Please enter a valid email address.");
    }
    if (!/^\d{10}$/.test(phone)) {
      hasError = true;
      setFieldError(phoneWrap, phoneError, "Please enter a valid 10-digit phone number.");
    }
    if (pass.length < 8) {
      hasError = true;
      setFieldError(passwordWrap, passwordError, "Password must be at least 8 characters.");
    }
    if (confirm !== pass || !confirm) {
      hasError = true;
      setFieldError(confirmWrap, confirmError, "Confirm password does not match.");
    }
    if (!termsInput?.checked) {
      hasError = true;
      termsWrap?.classList.add("error");
      if (termsError) {
        termsError.textContent = "Please accept terms and conditions.";
        termsError.classList.add("is-visible");
      }
    }

    clearLoading(submitButton, submitText, "Sign Up");
    if (hasError) {
      triggerShake(screen);
      return;
    }

    submitButton?.classList.add("is-success");
    if (submitText) submitText.textContent = "Created";
    await new Promise((resolve) => setTimeout(resolve, 1000));
    submitButton?.classList.remove("is-success");
    if (submitText) submitText.textContent = "Sign Up";
    window.location.href = "login-screen.html";
  });
}

document.addEventListener("DOMContentLoaded", () => {
  if (window.lucide?.createIcons) {
    window.lucide.createIcons();
  }
  initSplash();
  initCheckEmailScreen();
  initMarketplacePopups();
  initMyStoreTabs();
  initFaq();
  const form = document.querySelector("[data-auth-form]");
  if (!form) return;
  const type = form.getAttribute("data-form-type");
  if (type === "login") initLoginForm(form);
  if (type === "forgot") initForgotForm(form);
  if (type === "signup") initSignupForm(form);
  if (type === "contact") initContactForm(form);
});
