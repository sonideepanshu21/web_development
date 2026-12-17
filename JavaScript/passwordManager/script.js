(() => {
	const storageKey = "keykeeper.credentials.v1";
	const form = document.querySelector("#credential-form");
	const nameInput = document.querySelector("#website-name");
	const urlInput = document.querySelector("#website-url");
	const usernameInput = document.querySelector("#username");
	const passwordInput = document.querySelector("#password");
	const formTitle = document.querySelector("#form-title");
	const formMessage = document.querySelector("#form-message");
	const submitButton = document.querySelector("#submit-button");
	const cancelButton = document.querySelector("#cancel-edit");
	const formPasswordToggle = document.querySelector("#form-password-toggle");
	const searchInput = document.querySelector("#search-input");
	const credentialList = document.querySelector("#credential-list");
	const emptyState = document.querySelector("#empty-state");
	const entryCount = document.querySelector("#entry-count");
	const entryLabel = document.querySelector("#entry-label");
	const resultCount = document.querySelector("#result-count");
	const storageWarning = document.querySelector("#storage-warning");
	let credentials = loadCredentials();
	let editingId = null;

	function loadCredentials() {
		try {
			const saved = JSON.parse(localStorage.getItem(storageKey) || "[]");
			return Array.isArray(saved) ? saved.filter(isCredential) : [];
		} catch {
			storageWarning.hidden = false;
			storageWarning.textContent = "Saved passwords could not be read from this browser.";
			return [];
		}
	}

	function isCredential(item) {
		return item && typeof item.id === "string" && typeof item.websiteName === "string" &&
			typeof item.websiteUrl === "string" && typeof item.username === "string" &&
			typeof item.password === "string";
	}

	function persistCredentials() {
		try {
			localStorage.setItem(storageKey, JSON.stringify(credentials));
			storageWarning.hidden = true;
			return true;
		} catch {
			storageWarning.hidden = false;
			storageWarning.textContent = "This browser could not save changes. Check its storage settings and try again.";
			return false;
		}
	}

	function makeElement(tag, className, text) {
		const element = document.createElement(tag);
		if (className) element.className = className;
		if (text !== undefined) element.textContent = text;
		return element;
	}

	function createAction(label, className, callback, ariaLabel) {
		const button = makeElement("button", `action-button ${className}`, label);
		button.type = "button";
		button.setAttribute("aria-label", ariaLabel);
		button.addEventListener("click", callback);
		return button;
	}

	function render() {
		const query = searchInput.value.trim().toLocaleLowerCase();
		const visibleCredentials = credentials.filter((item) => item.websiteName.toLocaleLowerCase().includes(query));
		credentialList.replaceChildren();
		visibleCredentials.forEach((item, index) => credentialList.append(createCredentialRow(item, index)));

		const total = credentials.length;
		entryCount.textContent = String(total);
		entryLabel.textContent = total === 1 ? "saved login" : "saved logins";
		resultCount.textContent = `${visibleCredentials.length} ${visibleCredentials.length === 1 ? "entry" : "entries"}`;
		emptyState.hidden = visibleCredentials.length > 0;
		emptyState.classList.toggle("is-filtered", total > 0 && visibleCredentials.length === 0);
		if (query && visibleCredentials.length === 0) {
			emptyState.querySelector("h3").textContent = "No matching websites";
			emptyState.querySelector("p").textContent = "Try another search term.";
		} else {
			emptyState.querySelector("h3").textContent = "Your vault is ready";
			emptyState.querySelector("p").textContent = "Add your first login using the form. It will show up here.";
		}
	}

	function createCredentialRow(item, index) {
		const row = makeElement("article", "credential-row");
		row.style.animationDelay = `${Math.min(index * 35, 175)}ms`;

		const siteCell = makeElement("div", "site-cell");
		const mark = makeElement("span", "site-mark", item.websiteName.trim().charAt(0) || "?");
		mark.setAttribute("aria-hidden", "true");
		const siteCopy = makeElement("div", "site-copy");
		siteCopy.append(makeElement("strong", "", item.websiteName));
		const siteLink = makeElement("a", "", displayUrl(item.websiteUrl));
		siteLink.href = item.websiteUrl;
		siteLink.target = "_blank";
		siteLink.rel = "noopener noreferrer";
		siteLink.setAttribute("aria-label", `Open ${item.websiteName} website in a new tab`);
		siteCopy.append(siteLink);
		siteCell.append(mark, siteCopy);

		const loginCopy = makeElement("div", "login-copy");
		loginCopy.append(makeElement("strong", "", item.username));
		const passwordText = makeElement("span", "", "••••••••");
		passwordText.dataset.visible = "false";
		passwordText.dataset.password = item.password;
		loginCopy.append(passwordText);

		const actions = makeElement("div", "row-actions");
		const revealButton = createAction("Show", "", () => {
			const isVisible = passwordText.dataset.visible === "true";
			passwordText.textContent = isVisible ? "••••••••" : item.password;
			passwordText.dataset.visible = String(!isVisible);
			revealButton.textContent = isVisible ? "Show" : "Hide";
			revealButton.setAttribute("aria-label", `${isVisible ? "Show" : "Hide"} password for ${item.websiteName}`);
		}, `Show password for ${item.websiteName}`);
		actions.append(
			revealButton,
			createAction("Edit", "", () => beginEdit(item), `Edit ${item.websiteName}`),
			createAction("Delete", "delete-button", () => deleteCredential(item), `Delete ${item.websiteName}`),
		);

		row.append(siteCell, loginCopy, actions);
		return row;
	}

	function displayUrl(value) {
		try {
			return new URL(value).hostname.replace(/^www\./, "");
		} catch {
			return value;
		}
	}

	function showMessage(message, isError = false) {
		formMessage.textContent = message;
		formMessage.classList.toggle("is-error", isError);
	}

	function resetForm() {
		form.reset();
		editingId = null;
		formTitle.textContent = "Add a password";
		submitButton.textContent = "Add password";
		cancelButton.hidden = true;
		passwordInput.type = "password";
		formPasswordToggle.textContent = "Show";
		formPasswordToggle.setAttribute("aria-label", "Show password");
		formPasswordToggle.setAttribute("aria-pressed", "false");
		showMessage("");
	}

	function beginEdit(item) {
		editingId = item.id;
		nameInput.value = item.websiteName;
		urlInput.value = item.websiteUrl;
		usernameInput.value = item.username;
		passwordInput.value = item.password;
		formTitle.textContent = "Update password";
		submitButton.textContent = "Save changes";
		cancelButton.hidden = false;
		showMessage(`Editing ${item.websiteName}`);
		form.scrollIntoView({ behavior: "smooth", block: "center" });
		nameInput.focus();
	}

	function deleteCredential(item) {
		if (!window.confirm(`Delete the saved login for ${item.websiteName}?`)) return;
		credentials = credentials.filter((entry) => entry.id !== item.id);
		persistCredentials();
		if (editingId === item.id) resetForm();
		render();
		showMessage(`${item.websiteName} was deleted.`);
	}

	function createId() {
		return typeof crypto !== "undefined" && crypto.randomUUID
			? crypto.randomUUID()
			: `${Date.now()}-${Math.random().toString(16).slice(2)}`;
	}

	form.addEventListener("submit", (event) => {
		event.preventDefault();
		if (!form.reportValidity()) return;

		const parsedUrl = new URL(urlInput.value.trim());
		if (!['http:', 'https:'].includes(parsedUrl.protocol)) {
			urlInput.setCustomValidity('Use a website URL starting with http:// or https://.');
			urlInput.reportValidity();
			urlInput.setCustomValidity('');
			return;
		}

		const existing = credentials.find((item) => item.id === editingId);
		const entry = {
			id: editingId || createId(),
			websiteName: nameInput.value.trim(),
			websiteUrl: urlInput.value.trim(),
			username: usernameInput.value.trim(),
			password: passwordInput.value,
			createdAt: existing?.createdAt || new Date().toISOString(),
			updatedAt: new Date().toISOString(),
		};

		if (!entry.websiteName || !entry.username || !entry.password) {
			showMessage("Please complete every field.", true);
			return;
		}

		credentials = existing
			? credentials.map((item) => item.id === editingId ? entry : item)
			: [entry, ...credentials];

		if (!persistCredentials()) return;
		resetForm();
		showMessage(existing ? "Password updated." : "Password added.");
		render();
	});

	formPasswordToggle.addEventListener("click", () => {
		const isVisible = passwordInput.type === "text";
		passwordInput.type = isVisible ? "password" : "text";
		formPasswordToggle.textContent = isVisible ? "Show" : "Hide";
		formPasswordToggle.setAttribute("aria-label", `${isVisible ? "Show" : "Hide"} password`);
		formPasswordToggle.setAttribute("aria-pressed", String(!isVisible));
	});

	cancelButton.addEventListener("click", resetForm);
	searchInput.addEventListener("input", render);
	document.addEventListener("keydown", (event) => {
		if (event.key === "/" && !["INPUT", "TEXTAREA"].includes(document.activeElement.tagName)) {
			event.preventDefault();
			searchInput.focus();
		}
		if (event.key === "Escape" && document.activeElement === searchInput) {
			searchInput.value = "";
			render();
			searchInput.blur();
		}
	});

	render();
})();
