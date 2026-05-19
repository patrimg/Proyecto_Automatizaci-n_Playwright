@check_box @R1
Feature: Validacion del flujo Check_Box

#Descripcion de la historia de usuario
#Como usuario 
#Quiero  seleccionar un elemento(Check box)
#Para validar el funcionamiento del flujo

Background: Ingresar a la web 

Given que el usuario ingresa a la web
@esc001_happy_check_box @R1
Scenario: Seleccionar una opción del check_Box
When selecciono la opcion check_Box
And selecciono la opcion "HTML"