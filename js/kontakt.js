{
  document.getElementById('year').textContent = new Date().getFullYear();
  const form = document.getElementById('form');
  const status = document.getElementById('status');
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!form.checkValidity()) { status.textContent = 'Bitte fülle Name, eine gültige E-Mail und deine Nachricht aus.'; return; }
    const key = form.access_key.value;
    if (key === 'WEB3FORMS_ACCESS_KEY') { status.textContent = 'Vorschau: Das Formular wird beim Go-live mit Web3Forms verbunden.'; return; }
    const btn = form.querySelector('.send');
    btn.disabled = true; status.textContent = 'Wird gesendet …';
    try {
      const res = await fetch(form.action, { method: 'POST', headers: { 'Accept': 'application/json' }, body: new FormData(form) });
      const data = await res.json();
      if (data.success) { form.reset(); status.textContent = 'Danke! Deine Nachricht ist bei uns angekommen.'; }
      else { status.textContent = 'Das hat leider nicht geklappt. Schreib uns gern direkt an hallo@effzeh-confianza.de.'; }
    } catch (err) {
      status.textContent = 'Das hat leider nicht geklappt. Schreib uns gern direkt an hallo@effzeh-confianza.de.';
    } finally { btn.disabled = false; }
  });
}
