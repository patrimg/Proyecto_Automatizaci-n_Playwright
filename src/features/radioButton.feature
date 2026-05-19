@radio_button @R1
Feature: Validacion del flujo Radio Button

#Descripcion de la historia de usuario
#Como usuario 
#Quiero  seleccionar un elemento(Radio Button)
#Para validar el funcionamiento del flujo

Background: Ingresar a la web 

Given que el usuario ingresa a la web para seleccionar el Radio Button
@esc001_happy_radio_button @R1
Scenario: Seleccionar una opcion del radio Button
 When selecciono la opcion Radio Button
 And selecciono la opcion "Sí", para el elemento Radio Button