@selectOption @R1
Feature: Validacion del flujo selectOption

#Descripcion de la historia de usuario
#Como usuario 
#Quiero  seleccionar un elemento(selectOption)
#Para validar el funcionamiento del flujo

Background: Ingresar a la web 
Given el usuario ingresa al sitio web

@esc001_happy_selectOption @R1
Scenario: Seleccionar un país
 When selecciono la opción selectOption
 And selecciono la opción "Colombia" de la lista