export async function sendUserDetails(data: any) {
    // internal implementation abstracted here — update endpoint / headers as needed
    const res = await fetch("/api/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
    });

    if (!res.ok) {
        let message = `Request failed with status : ${res.status}`;
        try {
            const payload = await res.json();
            if (payload && payload.message) message = payload.message;
        } catch {
            // ignore
        }
        throw new Error(message);
    }

    return res.json();
}