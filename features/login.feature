Feature: Login

  Scenario: Inicio de sesión con credenciales válidas
    Given que estoy en la página de login
    When ingreso el usuario "standard_user" y la contraseña "secret_sauce"
    Then debería iniciar sesión correctamente

  Scenario: Inicio de sesión con credenciales inválidas
    Given que estoy en la página de login
    When ingreso el usuario "locked_out_user" y la contraseña "secret_sauce"
    Then debería ver un mensaje de error de inicio de sesión

  Scenario: Usuario bloqueado no puede acceder a la página de productos
    Given que estoy en la página de login
    When ingreso el usuario "locked_out_user" y la contraseña "secret_sauce"
    Then debería ver un mensaje de error de inicio de sesión
    And no debería poder acceder a la página de productos
