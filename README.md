# Alky-Wallet

Proyecto de aprendizaje que simula una aplicación web de billetera digital con navegación entre páginas, interacción básica y uso de JavaScript para gestionar saldo y transacciones.

## Descripción

Alky-Wallet es una pequeña aplicación front-end desarrollada con HTML, CSS, Bootstrap y JavaScript puro. El proyecto está diseñado para practicar conceptos de desarrollo web como:

- Estructuración de páginas HTML.
- Estilos con CSS y Bootstrap.
- Interacción con el DOM usando JavaScript.
- Manejo de formularios y validaciones básicas.
- Simulación de datos para mostrar depósitos, transacciones y login.

## Estructura del proyecto

- `index.html` - Página de bienvenida principal.
- `menu.html` - Menú principal con enlaces a las acciones disponibles.
- `deposito.html` - Página para simular depósitos y actualizar el saldo.
- `enviar.html` - Página para simular envío de dinero y lista de contactos.
- `transacciones.html` - Página para mostrar un historial de transacciones.
- `login.html` - Formulario de inicio de sesión simulado.
- `assets/css/estilos.css` - Estilos personalizados del proyecto.
- `assets/js/deposito.js` - Lógica para manejar depósitos y actualizar el balance.
- `assets/js/login.js` - Lógica para validar el login con credenciales simuladas.
- `assets/js/transacciones.js` - Lógica para mostrar una lista simulada de transacciones.

## Tecnologías usadas

- HTML5
- CSS3
- Bootstrap 5
- JavaScript (DOM, eventos, formularios)

## Funcionamiento

1. El usuario navega entre las páginas usando la barra de navegación.
2. `login.html` contiene un formulario con email y contraseña. Las credenciales simuladas son:
   - Email: `usuario@gmail.com`
   - Password: `123456`
3. `deposito.html` permite ingresar un monto y sumar ese valor al balance inicial. Se muestra un mensaje de confirmación y el balance se actualiza.
4. `transacciones.html` muestra un historial de transacciones simuladas con ingresos y gastos.
5. `menu.html` funciona como panel de acceso para las acciones principales.

## Características principales

- Navegación entre páginas con enlaces en el menú.
- Validación básica de formularios.
- Actualización dinámica del balance con JavaScript.
- Uso de `confirm()` y `alert()` para interacción con el usuario.
- Simulación de datos para transacciones y saldo.

## Buenas prácticas y recomendaciones

- Mantener la lógica JavaScript separada de los archivos HTML.
- Usar `defer` en los scripts para asegurar la carga correcta del DOM.
- Usar clases de Bootstrap para una presentación consistente y responsive.
- Validar los datos de entrada antes de procesarlos.
- Agregar más validaciones y almacenamiento persistente cuando se avance a una versión real.

## Cómo probar el proyecto

1. Abrir el archivo `index.html` en el navegador.
2. Navegar a `login.html` si se desea probar el inicio de sesión.
3. Ingresar montos en `deposito.html` y observar la actualización del saldo.
4. Revisar `transacciones.html` para ver la lista de movimientos simulados.

## Notas

- Este proyecto no usa backend ni base de datos real.
- Los datos se manejan localmente en el navegador y no se guardan luego de recargar la página.
- Es ideal para aprendizaje de frontend y para preparar una versión con almacenamiento real.
