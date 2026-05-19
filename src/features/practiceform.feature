@Practic_Form @R1
Feature: Validacion del formulario practice Form
  #Como usuario
  #Quiero ingresar mis datos en el formulario 
  #Para enviarlos correctamente

  Background: Navegar al sitio web
    Given que el usuario ingresa a la página web de practice form

  @esc001_happy_practice_form @R1
  Scenario: Envío exitoso con datos válidos
    And selecciona la opcion Practice Form
    When digito "Patricia" en el campo nombre
    And ingreso "Mejia" en el campo apellido
    And escribo "mejiagonzalezpatricia@gmail.com" en el campo email
    And ingreso "3155032881" en el campo mobile
    And Selecciono "Female" en el campo genero
    And digito la fecha "16/12/1984" en el campo Date of Birth
    And ingreso "Ingles" en el campo subject
    And ingreso la opción "Arequipa" del estado
    And selecciono la opcion "Sports" de los hobbies
    And digito "Carrera 9 9-21" en el campo Address
    When hago click en boton submit
    Then Verifico el mensaje "Formulario enviado correctamente"
