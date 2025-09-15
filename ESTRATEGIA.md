### 1. **Page Object Model (POM)**

Se implementó el patrón POM para separar la lógica de interacción con la interfaz de usuario en clases específicas por página (`loginPage.js`, `productsPage.js`, `cartPage.js`, `checkoutPage.js`). Esto mejora la mantenibilidad y reutilización del código.

### 2. **BDD con Cucumber y Gherkin**

Los escenarios de prueba están escritos en lenguaje natural (español) usando Gherkin, facilitando la comunicación entre equipos técnicos y no técnicos. Cucumber ejecuta estos escenarios y enlaza con los step definitions.
### 3. **Manejo de diferentes tipos de usuarios**

Se contemplan escenarios para usuarios con credenciales válidas (`standard_user`) y bloqueados (`locked_out_user`), cubriendo casos positivos y negativos.

### 4. **Validación paso a paso**

Cada paso valida estados concretos, como la URL, mensajes de error, elementos visibles y textos, asegurando que la aplicación responde correctamente.

## Credenciales para pruebas

- Usuario estándar: `standard_user` / `secret_sauce`
- Usuario bloqueado: `locked_out_user` / `secret_sauce`
