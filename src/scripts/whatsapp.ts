export function initQuote(form: HTMLFormElement) {
  const service = form.querySelector<HTMLSelectElement>('#service')!;
  const from = form.querySelector<HTMLInputElement>('#from')!;
  const to = form.querySelector<HTMLInputElement>('#to')!;
  const details = form.querySelector<HTMLTextAreaElement>('#details')!;
  const validate = (field: HTMLInputElement) => {
    const valid = !!field.value.trim();
    field.setAttribute('aria-invalid', String(!valid));
    document.getElementById(field.id + '-error')!.textContent = valid ? '' : form.dataset.invalid!;
    return valid;
  };
  [from, to].forEach((field) =>
    field.addEventListener('input', () => {
      if (field.hasAttribute('aria-invalid')) validate(field);
    }),
  );
  document.querySelectorAll<HTMLElement>('[data-service]').forEach((link) => {
    link.addEventListener('click', () => (service.value = link.dataset.service!));
  });
  document.querySelector('#use-city')!.addEventListener('click', () => {
    from.value = document.querySelector<HTMLInputElement>('#city')!.value;
    validate(from);
  });
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const invalid = [from, to].filter((field) => !validate(field));
    if (invalid.length) {
      invalid[0].focus();
      return;
    }
    const lines = [form.dataset.greeting];
    for (const field of [service, from, to, details]) {
      const value = field === service ? service.selectedOptions[0].text : field.value.trim();
      if (value) lines.push(field.labels![0].firstChild!.textContent!.trim() + ': ' + value);
    }
    window.open(
      form.dataset.wa + '?text=' + encodeURIComponent(lines.join('\n\n')),
      '_blank',
      'noopener,noreferrer',
    );
  });
}
