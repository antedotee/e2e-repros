# e2e repros

Minimal reproductions for bug reports to [e2e-inc/e2e](https://github.com/e2e-inc/e2e).

- [`hidden-label-name`](./hidden-label-name): `toHaveAccessibleName` reads an empty name on a control `getByRole` found by its hidden `<label>`, `<legend>`, `<figcaption>`, or `<caption>`.
