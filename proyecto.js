        let carrito = [];
        let total = 0;

        function actualizarCarrito() {
            const listaCarrito = document.getElementById('listaCarrito');
            const totalSpan = document.getElementById('total');
            
            if(carrito.length === 0) {
                listaCarrito.innerHTML = '<p>Carrito vacío</p>';
                totalSpan.textContent = '0';
                return;
            }
            
            let texto = '';
            for(let i = 0; i < carrito.length; i++) {
                let precio = 0;
                if(carrito[i] == "Carne Asada") precio = 12;
                if(carrito[i] == "Costillas BBQ") precio = 18;
                if(carrito[i] == "Camarones") precio = 16;
                if(carrito[i] == "Salmón") precio = 20;
                if(carrito[i] == "Hamburguesa Clásica") precio = 9;
                if(carrito[i] == "Hamburguesa Doble") precio = 12;
                if(carrito[i] == "Lasagna") precio = 13;
                if(carrito[i] == "Spaghetti Alfredo") precio = 11;
                
                texto += (i+1) + ". " + carrito[i] + " - $" + precio + "\n";
            }
            
            listaCarrito.innerHTML = '<pre class="texto-carrito">' + texto + '</pre>';
            totalSpan.textContent = total;
        }

        function eliminarDelCarrito(n) {
            let producto = carrito[n];
            if(producto == "Carne Asada") total -= 12;
            if(producto == "Costillas BBQ") total -= 18;
            if(producto == "Camarones") total -= 16;
            if(producto == "Salmón") total -= 20;
            if(producto == "Hamburguesa Clásica") total -= 9;
            if(producto == "Hamburguesa Doble") total -= 12;
            if(producto == "Lasagna") total -= 13;
            if(producto == "Spaghetti Alfredo") total -= 11;
            
            carrito.splice(n, 1);
            actualizarCarrito();
            alert("Producto eliminado");
        }

        function mostrarMenuComidas() {// esto sirve para mostrar el menu de comidas y ocultar los otros paneles
            document.getElementById('panelCategorias').style.display = 'block';
            document.getElementById('panelCarnes').style.display = 'none';
            document.getElementById('panelMariscos').style.display = 'none';
            document.getElementById('panelHamburguesas').style.display = 'none';
            document.getElementById('panelPastas').style.display = 'none';
        }

        function mostrarCarnes() {
            document.getElementById('panelCategorias').style.display = 'none';
            document.getElementById('panelCarnes').style.display = 'block';
            document.getElementById('panelMariscos').style.display = 'none';
            document.getElementById('panelHamburguesas').style.display = 'none';
            document.getElementById('panelPastas').style.display = 'none';
        }

        function mostrarMariscos() {
            document.getElementById('panelCategorias').style.display = 'none';
            document.getElementById('panelCarnes').style.display = 'none';
            document.getElementById('panelMariscos').style.display = 'block';
            document.getElementById('panelHamburguesas').style.display = 'none';
            document.getElementById('panelPastas').style.display = 'none';
        }

        function mostrarHamburguesas() {
            document.getElementById('panelCategorias').style.display = 'none';
            document.getElementById('panelCarnes').style.display = 'none';
            document.getElementById('panelMariscos').style.display = 'none';
            document.getElementById('panelHamburguesas').style.display = 'block';
            document.getElementById('panelPastas').style.display = 'none';
        }

        function mostrarPastas() {
            document.getElementById('panelCategorias').style.display = 'none';
            document.getElementById('panelCarnes').style.display = 'none';
            document.getElementById('panelMariscos').style.display = 'none';
            document.getElementById('panelHamburguesas').style.display = 'none';
            document.getElementById('panelPastas').style.display = 'block';
        }

        function ocultarPaneles() {
            document.getElementById('panelCategorias').style.display = 'none';
            document.getElementById('panelCarnes').style.display = 'none';
            document.getElementById('panelMariscos').style.display = 'none';
            document.getElementById('panelHamburguesas').style.display = 'none';
            document.getElementById('panelPastas').style.display = 'none';
        }

        function agregarProducto(producto, precio) {
            carrito.push(producto);
            total += precio;
            actualizarCarrito();
            alert(`${producto} agregado al carrito`);
        }

        function verCarrito() {
            if(carrito.length == 0) {
                alert("Carrito vacío");
                return;
            }
            
            let texto = "===== CARRITO =====\n\n";
            for(let i = 0; i < carrito.length; i++) {
                let precio = 0;
                if(carrito[i] == "Carne Asada") precio = 12;
                if(carrito[i] == "Costillas BBQ") precio = 18;
                if(carrito[i] == "Camarones") precio = 16;
                if(carrito[i] == "Salmón") precio = 20;
                if(carrito[i] == "Hamburguesa Clásica") precio = 9;
                if(carrito[i] == "Hamburguesa Doble") precio = 12;
                if(carrito[i] == "Lasagna") precio = 13;
                if(carrito[i] == "Spaghetti Alfredo") precio = 11;
                
                texto += (i+1) + ". " + carrito[i] + " - $" + precio + "\n";
            }
            texto += "\nTOTAL: $" + total;
            alert(texto);
        }

        function quitarProducto() {
            if(carrito.length == 0) {
                alert("No hay productos para quitar");
                return;
            }
            
            let texto = "===== QUITAR PRODUCTO =====\n\n";
            for(let i = 0; i < carrito.length; i++) {
                let precio = 0;
                if(carrito[i] == "Carne Asada") precio = 12;
                if(carrito[i] == "Costillas BBQ") precio = 18;
                if(carrito[i] == "Camarones") precio = 16;
                if(carrito[i] == "Salmón") precio = 20;
                if(carrito[i] == "Hamburguesa Clásica") precio = 9;
                if(carrito[i] == "Hamburguesa Doble") precio = 12;
                if(carrito[i] == "Lasagna") precio = 13;
                if(carrito[i] == "Spaghetti Alfredo") precio = 11;
                
                texto += (i+1) + ". " + carrito[i] + " - $" + precio + "\n";
            }
            
            let quitar = prompt(texto + "\nIngrese número:");
            if (quitar === null || quitar=="") {
                alert("Operación cancelada");
                return;
            }
            
            if(quitar > 0 && quitar <= carrito.length) {
                let producto = carrito[quitar-1];
                if(producto == "Carne Asada") total -= 12;
                if(producto == "Costillas BBQ") total -= 18;
                if(producto == "Camarones") total -= 16;
                if(producto == "Salmón") total -= 20;
                if(producto == "Hamburguesa Clásica") total -= 9;
                if(producto == "Hamburguesa Doble") total -= 12;
                if(producto == "Lasagna") total -= 13;
                if(producto == "Spaghetti Alfredo") total -= 11;
                
                carrito.splice(quitar-1, 1);
                actualizarCarrito();
                alert("Producto eliminado");
            } else {
                alert("Opción inválida");
            }
        }

        function comprar() {
            if(carrito.length == 0) {
                alert("Carrito vacío");
                return;
            }
            
            let recibo = "===== RECIBO =====\n\n";
            for(let i = 0; i < carrito.length; i++) {
                let precio = 0;
                if(carrito[i] == "Carne Asada") precio = 12;
                if(carrito[i] == "Costillas BBQ") precio = 18; 
                if(carrito[i] == "Camarones") precio = 16;
                if(carrito[i] == "Salmón") precio = 20;
                if(carrito[i] == "Hamburguesa Clásica") precio = 9;
                if(carrito[i] == "Hamburguesa Doble") precio = 12;
                if(carrito[i] == "Lasagna") precio = 13;
                if(carrito[i] == "Spaghetti Alfredo") precio = 11;
                
                recibo += carrito[i] + " - $" + precio + "\n";
            }
            recibo += "\nTOTAL PAGADO: $" + total;
            alert(recibo);
            alert("Gracias por su compra");
            
            carrito = [];
            total = 0;
            actualizarCarrito();
        }

        function salir() {
            alert("Gracias por visitarnos");
            carrito = [];
            total = 0;
            actualizarCarrito();
            ocultarPaneles();
        }
        ocultarPaneles();
        actualizarCarrito();