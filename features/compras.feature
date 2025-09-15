Feature: Compra de productos

  Scenario: Agregar un producto al carrito desde la página de productos
    Given que estoy logueado como "standard_user" con contraseña "secret_sauce"
    When agrego un producto al carrito
    Then debería ver el icono del carrito con el número "1"

  Scenario: Ver los productos agregados en el carrito de compras
    Given que estoy logueado como "standard_user" con contraseña "secret_sauce"
    And agrego un producto al carrito
    When voy al carrito de compras
    Then debería ver el producto en el carrito

  Scenario: Agregar producto al carrito y completar compra
    Given que estoy logueado como "standard_user" con contraseña "secret_sauce"
    When agrego un producto al carrito
    And voy al carrito de compras
    Then debería ver el producto en el carrito
    When completo la compra con los datos "Juan", "Perez", "12345"
    Then debería ver la confirmación de compra
