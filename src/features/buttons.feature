@buttons @R1
Feature: Validacion del flujo Buttons

#Descripcion de la historia de usuario
#Como usuario 
#Quiero  hacer clic(Buttons)
#Para validar el funcionamiento del flujo

Background: Ingresar a la página web 

Given un usuario ingresa a la pagina web 
@esc001_happy_button @R1
Scenario: Dar clic en el boton enviar
 When selecciono la opcion Buttons
 And hago click en la opcion Enviar 
 Then valido el mensaje 'El button ha sido clickeado'