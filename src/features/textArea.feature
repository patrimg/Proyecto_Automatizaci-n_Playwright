@textArea @R1

Feature:Text Area

Como usuario 
Quiero ingresar datos en el area de texto o textArea
Para vasualizar la información.

Background: Navegar a la web

Given el usuario ingresa a la web

@sce01_happy_path_textArea @R1
Scenario:ingresar informacion en el textArea
When selecciono la opción text Area 
And ingreso el texto "Hola mundo"




