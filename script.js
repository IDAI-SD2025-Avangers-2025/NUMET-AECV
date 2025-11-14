
            function calculateTotal() {
                const form = document.getElementById('formulario_pedido_clasico');
                let subtotal = 0;
                let comisionRate = 0;

                const consultaSelected = form.querySelector('input[name="consulta"]:checked');
                if (consultaSelected) {
                    subtotal += parseFloat(consultaSelected.value);
                }

                const otrosServicios = document.getElementById('otros_servicios');
                if (otrosServicios && otrosServicios.value !== '0') {
                    subtotal += parseFloat(otrosServicios.value);
                }

                const checkboxes = form.querySelectorAll('input[type="checkbox"]:checked');
                checkboxes.forEach(checkbox => {
                    if (!isNaN(parseFloat(checkbox.value))) {
                        subtotal += parseFloat(checkbox.value);
                    }
                });
                
                const tipoPago = document.getElementById('tipo_pago');
                if (tipoPago) {
                    comisionRate = parseFloat(tipoPago.value);
                }

                let comision = subtotal * comisionRate;
                let total = subtotal + comision;

                const totalDisplay = document.getElementById('total_display');
                if (totalDisplay) {
                    totalDisplay.textContent = `$${total.toFixed(2) + ' MXN'}`;
                }
            }

            document.addEventListener('DOMContentLoaded', calculateTotal);