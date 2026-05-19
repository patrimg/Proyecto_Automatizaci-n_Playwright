@upload @R1
Feature: Validacion del flujo Upload

#Descripcion de la historia de usuario
#Como usuario 
#Quiero  cargar un archivo(Upload)
#Para validar el funcionamiento del flujo

Background: Ingresar a la página web 

Given el usuario ingresa a la pagina web

@esc001_happy_Upload @R1
Scenario: Cargar un archivo 
 When selecciono la opcion Upload 
 And cargo el documento "PruebaTesterFCV_2026", con el formato ".pdf"
