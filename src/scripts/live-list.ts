// Admin lists: send Show/Hide and Delete in the background and refresh only the table
// rows, so the page doesn't reload or move. Without JS the forms still work normally.
export function liveList() {
	const body = document.querySelector<HTMLElement>(".list tbody");
	if (!body) return;

	body.addEventListener("submit", async (e) => {
		const form = e.target as HTMLFormElement;
		// Skip a cancelled "Delete?" prompt, and forms that go to another page (Clone).
		if (e.defaultPrevented || form.hasAttribute("action")) return;
		e.preventDefault();

		const data = new FormData(form);
		const button = form.querySelector<HTMLButtonElement>("button")!;
		button.disabled = true;
		try {
			// The server redirects back to this list, so the response is the updated page.
			const res = await fetch(location.pathname, { method: "POST", body: data });
			const page = new DOMParser().parseFromString(await res.text(), "text/html");
			const error = page.querySelector(".notice-error")?.textContent;
			const fresh = page.querySelector(".list tbody");
			if (!res.ok || error || !fresh) throw new Error(error || "Couldn't save the change.");

			body.innerHTML = fresh.innerHTML;
			if (!body.children.length) location.reload(); // shows the "none yet" message
			// Keep keyboard focus on the same button (it's gone after a delete).
			[...body.querySelectorAll("form")]
				.find(
					(f) =>
						f.querySelector<HTMLInputElement>("[name=id]")?.value === data.get("id") &&
						f.querySelector<HTMLInputElement>("[name=action]")?.value === data.get("action"),
				)
				?.querySelector("button")
				?.focus({ preventScroll: true });
		} catch (err) {
			button.disabled = false;
			alert(`${err instanceof Error ? err.message : "Something went wrong."} Reload the page and try again.`);
		}
	});
}
