/* Exam-style practice for DELE A1 and A2 Spanish. Original practice material written for this app,
   modelled on the four parts of the DELE (reading, listening, writing, speaking).
   Not official exam questions. a = index of the right option. */
window.EXAM = {
A1: {
read: [
 {title:"Una nota en la nevera", text:"Hola, Lucía:\nHoy llego tarde a casa, a las nueve. Hay pasta en la nevera para la cena. ¿Puedes comprar pan y leche? El dinero está en la mesa de la cocina.\nUn beso,\nMamá", qs:[
  {q:"¿A qué hora llega la madre?", opts:["A las siete.","A las nueve.","A las doce."], a:1},
  {q:"¿Qué tiene que comprar Lucía?", opts:["Pasta y pan.","Pan y leche.","Leche y fruta."], a:1},
  {q:"¿Dónde está el dinero?", opts:["En la nevera.","En la mesa de la cocina.","En el bolso de Lucía."], a:1}]},
 {title:"Horario de la piscina", text:"PISCINA MUNICIPAL\nLunes a viernes: 7:00 – 21:00\nSábados: 9:00 – 14:00\nDomingos y festivos: cerrado\nEntrada: 4 € · Niños menores de 6 años: gratis", qs:[
  {q:"¿Cuándo está cerrada la piscina?", opts:["Los sábados.","Los domingos.","Los lunes."], a:1},
  {q:"¿Cuánto paga un niño de 4 años?", opts:["Nada.","2 euros.","4 euros."], a:0, explain:"gratis = free."}]},
 {title:"Anuncio: se busca compañera de piso", text:"Busco compañera de piso. Habitación grande con balcón, en el centro, cerca del metro. 350 € al mes. No fumadores. Escribe a: pisocentro@correo.es", qs:[
  {q:"¿Cómo es la habitación?", opts:["Pequeña y con balcón.","Grande y con balcón.","Grande y sin ventana."], a:1},
  {q:"¿Qué persona NO puede vivir en el piso?", opts:["Una persona que fuma.","Una estudiante.","Una persona que trabaja."], a:0, explain:"No fumadores = no smokers."}]},
 {title:"Un correo de Pablo", text:"¡Hola, Emma!\nMe llamo Pablo y soy tu nuevo compañero de intercambio. Tengo 25 años y soy de Málaga. Estudio informática y trabajo los fines de semana en un restaurante. Me gusta mucho el cine y jugar al tenis. ¿Y a ti? ¿Qué te gusta hacer?\nUn saludo,\nPablo", qs:[
  {q:"¿De dónde es Pablo?", opts:["De Madrid.","De Málaga.","De Mallorca."], a:1},
  {q:"¿Cuándo trabaja Pablo?", opts:["Todos los días.","Los fines de semana.","Por las mañanas."], a:1},
  {q:"¿Qué le gusta a Pablo?", opts:["El cine y el tenis.","Cocinar y leer.","El fútbol y la música."], a:0}]},
 {title:"En el restaurante", text:"MENÚ DEL DÍA – 12 €\nPrimer plato: ensalada mixta o sopa de verduras\nSegundo plato: pollo con patatas o pescado a la plancha\nPostre: fruta o helado\nPan, bebida y café incluidos", qs:[
  {q:"¿Qué incluye el menú?", opts:["Solo el primer plato.","Dos platos, postre, pan, bebida y café.","Dos platos y postre, pero no la bebida."], a:1},
  {q:"¿Qué plato es para una persona vegetariana?", opts:["La sopa de verduras.","El pollo con patatas.","El pescado a la plancha."], a:0}]},
 {title:"Aviso en la clase", text:"AVISO\nMañana, jueves, no hay clase de español con la profesora Ruiz. La clase es el viernes a la misma hora, en el aula 12.\nGracias.", qs:[
  {q:"¿Qué pasa el jueves?", opts:["Hay clase en el aula 12.","No hay clase.","La clase es más larga."], a:1},
  {q:"¿Cuándo es la clase?", opts:["El viernes.","El miércoles.","El lunes."], a:0}]},
 {title:"Tienda de ropa", text:"REBAJAS\nCamisetas: 8 €\nPantalones: 20 €\nZapatos: 50 % de descuento\nHorario: de 10:00 a 20:00, de lunes a sábado", qs:[
  {q:"¿Cuánto cuesta una camiseta?", opts:["8 euros.","20 euros.","50 euros."], a:0},
  {q:"¿Qué productos son la mitad de precio?", opts:["Las camisetas.","Los pantalones.","Los zapatos."], a:2, explain:"50 % de descuento = half price."}]},
 {title:"Mensaje de Marta", text:"Hola, Sara. ¿Quieres venir a mi fiesta de cumpleaños? Es el sábado a las ocho, en mi casa (calle Sol, 5, 2.º B). Si quieres, trae algo de beber. ¡Hasta el sábado!", qs:[
  {q:"¿Por qué hay una fiesta?", opts:["Es el cumpleaños de Marta.","Marta tiene una casa nueva.","Sara termina los estudios."], a:0},
  {q:"¿Qué puede llevar Sara?", opts:["Comida.","Algo de beber.","Un regalo."], a:1}]},
 {title:"La familia de Andrés", text:"Me llamo Andrés y vivo en Valencia con mi mujer, Laura, y nuestros dos hijos, Hugo y Sofía. Hugo tiene ocho años y Sofía tiene cinco. Mis padres viven en un pueblo cerca de la ciudad. Los domingos comemos todos juntos en su casa.", qs:[
  {q:"¿Cuántos hijos tiene Andrés?", opts:["Uno.","Dos.","Tres."], a:1},
  {q:"¿Dónde comen los domingos?", opts:["En casa de Andrés.","En un restaurante.","En casa de los padres de Andrés."], a:2}]},
 {title:"Biblioteca", text:"BIBLIOTECA PÚBLICA\nPara sacar libros necesitas el carné de la biblioteca. Es gratis. Puedes llevar 4 libros durante 15 días. Por favor, silencio en la sala de lectura.", qs:[
  {q:"¿Cuántos libros puedes llevar a casa?", opts:["Dos.","Cuatro.","Quince."], a:1},
  {q:"¿Cuánto cuesta el carné?", opts:["Nada.","4 euros.","15 euros."], a:0}]},
 {title:"Mi día", text:"Me levanto a las siete. Desayuno café con tostadas y salgo de casa a las ocho. Voy al trabajo en bicicleta. Como en la oficina a las dos. Por la tarde voy al gimnasio y ceno a las nueve. Me acuesto a las once.", qs:[
  {q:"¿Cómo va al trabajo?", opts:["En autobús.","En bicicleta.","A pie."], a:1},
  {q:"¿Qué hace por la tarde?", opts:["Va al gimnasio.","Va al cine.","Trabaja en casa."], a:0}]},
 {title:"Hotel Mar Azul", text:"Hotel Mar Azul ★★★\nA 100 metros de la playa. Habitaciones con aire acondicionado y wifi gratis. Desayuno de 7:30 a 10:30. Piscina abierta de junio a septiembre. Aparcamiento: 10 € al día.", qs:[
  {q:"¿Qué es gratis en el hotel?", opts:["El aparcamiento.","El wifi.","El desayuno."], a:1},
  {q:"¿Cuándo está abierta la piscina?", opts:["Todo el año.","En verano.","En invierno."], a:1}]}
],
listen: [
 {title:"En la cafetería", lines:[["Camarero","Hola, buenos días. ¿Qué van a tomar?"],["Mujer","Para mí, un café con leche y una tostada con tomate."],["Hombre","Y para mí, un zumo de naranja, por favor."],["Camarero","Muy bien, ahora mismo."]], qs:[
  {q:"¿Qué toma el hombre?", opts:["Un café con leche.","Un zumo de naranja.","Una tostada."], a:1}]},
 {title:"Un mensaje en el contestador", lines:[["Pedro","Hola, Ana, soy Pedro. Te llamo porque mañana no puedo ir al cine contigo. Tengo que trabajar. ¿Vamos el domingo? Llámame, por favor. Adiós."]], qs:[
  {q:"¿Por qué no puede ir Pedro al cine mañana?", opts:["Está enfermo.","Tiene que trabajar.","No tiene dinero."], a:1},
  {q:"¿Qué día propone Pedro?", opts:["El sábado.","El domingo.","El lunes."], a:1}]},
 {title:"En la estación", lines:[["Megafonía","Atención, por favor. El tren con destino a Barcelona sale a las diez y cuarto de la vía cuatro."]], qs:[
  {q:"¿A qué hora sale el tren?", opts:["A las 10:15.","A las 10:45.","A las 4:10."], a:0},
  {q:"¿De qué vía sale?", opts:["De la vía dos.","De la vía cuatro.","De la vía diez."], a:1}]},
 {title:"Presentaciones", lines:[["Carlos","Hola, me llamo Carlos. ¿Y tú?"],["Nora","Yo soy Nora. Soy holandesa, de Delft."],["Carlos","¡Encantado! ¿Y qué haces aquí en Madrid?"],["Nora","Estudio español en una academia."]], qs:[
  {q:"¿De dónde es Nora?", opts:["De Madrid.","De Holanda.","De Alemania."], a:1},
  {q:"¿Qué hace Nora en Madrid?", opts:["Trabaja en un hotel.","Estudia español.","Está de vacaciones."], a:1}]},
 {title:"En la tienda", lines:[["Clienta","Perdone, ¿cuánto cuesta esta camiseta?"],["Dependiente","Quince euros. ¿Qué talla necesita?"],["Clienta","La M, por favor. ¿La tiene en azul?"],["Dependiente","Sí, aquí tiene."]], qs:[
  {q:"¿Cuánto cuesta la camiseta?", opts:["5 euros.","15 euros.","50 euros."], a:1},
  {q:"¿De qué color la quiere?", opts:["Roja.","Azul.","Negra."], a:1}]},
 {title:"¿Dónde está?", lines:[["Turista","Perdone, ¿dónde está el museo?"],["Señora","Siga todo recto y tome la segunda calle a la derecha. El museo está al lado de una iglesia."],["Turista","¿Está lejos?"],["Señora","No, a cinco minutos a pie."]], qs:[
  {q:"¿Por dónde tiene que ir el turista?", opts:["La primera calle a la izquierda.","La segunda calle a la derecha.","La segunda calle a la izquierda."], a:1},
  {q:"¿Qué hay al lado del museo?", opts:["Una iglesia.","Un parque.","Un banco."], a:0}]},
 {title:"Planes para el fin de semana", lines:[["Lola","¿Qué haces el sábado?"],["Miguel","Por la mañana juego al fútbol y por la tarde voy a casa de mis abuelos."],["Lola","¿Y el domingo?"],["Miguel","El domingo descanso. ¿Vamos a la playa?"]], qs:[
  {q:"¿Qué hace Miguel el sábado por la tarde?", opts:["Juega al fútbol.","Visita a sus abuelos.","Va a la playa."], a:1}]},
 {title:"En el médico", lines:[["Médica","Buenos días. ¿Qué le pasa?"],["Paciente","Me duele mucho la garganta y tengo fiebre."],["Médica","Tome estas pastillas tres veces al día y beba mucha agua."]], qs:[
  {q:"¿Qué le duele al paciente?", opts:["La cabeza.","La garganta.","El estómago."], a:1},
  {q:"¿Cuántas veces al día toma las pastillas?", opts:["Una vez.","Dos veces.","Tres veces."], a:2}]},
 {title:"El tiempo", lines:[["Radio","Buenos días. Hoy en el norte de España llueve y hace frío. En el sur hace sol y calor, con temperaturas de treinta grados."]], qs:[
  {q:"¿Qué tiempo hace en el sur?", opts:["Llueve.","Hace sol y calor.","Hace frío."], a:1}]},
 {title:"Una reserva", lines:[["Recepcionista","Restaurante La Plaza, ¿dígame?"],["Cliente","Hola, quiero reservar una mesa para cuatro personas el viernes a las nueve."],["Recepcionista","¿A nombre de quién?"],["Cliente","De Javier Moreno."]], qs:[
  {q:"¿Para cuántas personas es la mesa?", opts:["Dos.","Cuatro.","Nueve."], a:1},
  {q:"¿Cuándo es la reserva?", opts:["El viernes a las nueve.","El jueves a las cuatro.","El sábado a las nueve."], a:0}]},
 {title:"En el supermercado", lines:[["Megafonía","Señores clientes: hoy tenemos una oferta especial. Dos kilos de naranjas por solo tres euros. Les recordamos que el supermercado cierra a las nueve y media."]], qs:[
  {q:"¿Qué está en oferta?", opts:["Las naranjas.","Las manzanas.","Los plátanos."], a:0},
  {q:"¿A qué hora cierra el supermercado?", opts:["A las 9:00.","A las 9:30.","A las 10:30."], a:1}]}
],
write: [
 {title:"Formulario: curso de español", kind:"form", prompt:"Quieres hacer un curso de español. Completa el formulario.", fields:["Nombre","Apellido(s)","Nacionalidad","Edad","Correo electrónico","Profesión","¿Por qué estudias español?","¿Qué días puedes ir a clase?"], model:"Nombre: Emma\nApellido(s): de Vries\nNacionalidad: holandesa\nEdad: 28 años\nCorreo electrónico: emma.devries@correo.nl\nProfesión: ingeniera\n¿Por qué estudias español? Porque quiero viajar por Sudamérica y hablar con la gente.\n¿Qué días puedes ir a clase? Los martes y los jueves por la tarde.", modelEn:"Sample answer with an invented person: name, surname, nationality, age, email, job, why, which days."},
 {title:"Formulario: hotel", kind:"form", prompt:"Vas a un hotel en Sevilla. Completa la ficha de registro.", fields:["Nombre y apellidos","Fecha de llegada","Número de noches","Tipo de habitación","Número de personas","Teléfono"], model:"Nombre y apellidos: Tom Bakker\nFecha de llegada: 14 de abril\nNúmero de noches: tres\nTipo de habitación: doble\nNúmero de personas: dos\nTeléfono: +31 6 1234 5678"},
 {title:"Un correo a un amigo", kind:"text", prompt:"Estás de vacaciones en España. Escribe un correo a un amigo (30–40 palabras).", checklist:["Saluda.","Di dónde estás.","Describe el hotel o la ciudad.","Di qué haces cada día.","Despídete."], minWords:30, model:"¡Hola, Marta!\nEstoy en Granada con mi hermana. El hotel es pequeño pero muy bonito y está en el centro. Por la mañana visitamos monumentos y por la tarde comemos tapas. ¡La Alhambra es preciosa!\nUn abrazo,\nEmma", modelEn:"Hi Marta! I'm in Granada with my sister. The hotel is small but very pretty and it's in the centre. In the morning we visit monuments and in the afternoon we eat tapas. The Alhambra is beautiful! Hugs, Emma"},
 {title:"Preséntate", kind:"text", prompt:"Escribe un texto sobre ti para una página de intercambio de idiomas (30–40 palabras).", checklist:["Tu nombre y tu edad.","De dónde eres y dónde vives.","Tu trabajo o tus estudios.","Qué te gusta hacer.","Qué idiomas hablas."], minWords:30, model:"¡Hola! Me llamo Emma y tengo 28 años. Soy de Utrecht, pero vivo en Delft. Soy ingeniera. Me gusta leer, cocinar y montar en bicicleta. Hablo neerlandés e inglés, y ahora estudio español.\nSaludos,\nEmma", modelEn:"Hi! My name is Emma and I'm 28. I'm from Utrecht but I live in Delft. I'm an engineer. I like reading, cooking and cycling. I speak Dutch and English, and now I'm studying Spanish."},
 {title:"Una nota para tu compañero de piso", kind:"text", prompt:"Escribe una nota a tu compañero de piso (25–35 palabras).", checklist:["Saluda.","Di que hoy no cenas en casa y por qué.","Pide un favor (comprar algo, sacar la basura…).","Despídete."], minWords:25, model:"Hola, Juan:\nHoy no ceno en casa porque tengo una reunión hasta tarde. ¿Puedes sacar la basura y comprar leche, por favor? Mañana cocino yo.\nGracias,\nEmma", modelEn:"Hi Juan, Today I'm not having dinner at home because I have a meeting until late. Can you take out the rubbish and buy milk, please? Tomorrow I'll cook. Thanks, Emma"},
 {title:"Invitación", kind:"text", prompt:"Invitas a tus compañeros de clase a una cena en tu casa. Escribe un mensaje (25–35 palabras).", checklist:["Saluda.","Di qué día y a qué hora es la cena.","Da tu dirección.","Di qué tienen que llevar.","Despídete."], minWords:25, model:"¡Hola a todos!\nEl viernes a las ocho hay cena en mi casa para celebrar el fin del curso. Mi dirección es calle Mayor, 12, 3.º A. Traed algo de beber, por favor.\n¡Hasta el viernes!\nEmma"}
],
speak: [
 {q:"¿Cómo te llamas?", en:"What's your name?", model:"Me llamo Emma. Mi apellido es de Vries."},
 {q:"¿De dónde eres?", en:"Where are you from?", model:"Soy holandesa, de Utrecht. Ahora vivo en Delft."},
 {q:"¿Dónde vives?", en:"Where do you live?", model:"Vivo en Delft, en un piso pequeño cerca del centro."},
 {q:"¿Cuántos años tienes?", en:"How old are you?", model:"Tengo veintiocho años."},
 {q:"¿A qué te dedicas?", en:"What do you do for a living?", model:"Soy ingeniera. Trabajo en una empresa de energía."},
 {q:"¿Qué idiomas hablas?", en:"Which languages do you speak?", model:"Hablo neerlandés, inglés y un poco de español."},
 {q:"¿Por qué estudias español?", en:"Why are you studying Spanish?", model:"Estudio español porque me gusta viajar y quiero hablar con la gente en España."},
 {q:"¿Cómo es tu familia?", en:"What is your family like?", model:"Mi familia es pequeña. Tengo un hermano. Mis padres viven en Utrecht."},
 {q:"¿Qué haces normalmente los fines de semana?", en:"What do you usually do at weekends?", model:"Los sábados hago deporte y veo a mis amigos. Los domingos descanso y cocino."},
 {q:"¿Qué te gusta comer?", en:"What do you like to eat?", model:"Me gusta mucho la pasta y el pescado. No me gusta la carne."},
 {q:"¿Cómo es tu casa?", en:"What is your home like?", model:"Mi casa es un piso pequeño. Tiene un dormitorio, un salón, una cocina y un baño."},
 {q:"¿A qué hora te levantas?", en:"What time do you get up?", model:"Me levanto a las siete de la mañana. Los fines de semana me levanto más tarde."},
 {q:"¿Cómo vas al trabajo o a clase?", en:"How do you get to work or class?", model:"Voy en bicicleta. Tardo quince minutos."},
 {q:"¿Qué tiempo hace hoy?", en:"What's the weather like today?", model:"Hoy hace frío y llueve un poco. Hace viento."},
 {q:"¿Cuál es tu comida favorita?", en:"What's your favourite food?", model:"Mi comida favorita es la paella. Me encanta el arroz."},
 {q:"¿Tienes animales en casa?", en:"Do you have pets?", model:"Sí, tengo un gato. Se llama Max y es negro."},
 {q:"Describe a tu mejor amigo o amiga.", en:"Describe your best friend.", model:"Mi mejor amiga se llama Lisa. Es alta y rubia. Es muy simpática y divertida."},
 {q:"¿Qué ropa llevas hoy?", en:"What are you wearing today?", model:"Hoy llevo unos vaqueros, un jersey azul y unas zapatillas blancas."},
 {q:"¿Qué hay en tu barrio?", en:"What is there in your neighbourhood?", model:"En mi barrio hay un supermercado, una farmacia, un parque y muchas cafeterías."},
 {q:"En una cafetería: pide algo para beber y para comer.", en:"In a café: order something to drink and to eat.", model:"Hola, buenos días. Un café con leche y un croissant, por favor. ¿Cuánto es?"},
 {q:"En la calle: pregunta dónde está la estación.", en:"In the street: ask where the station is.", model:"Perdone, ¿dónde está la estación de tren? ¿Está lejos?"},
 {q:"En una tienda: pregunta el precio de unos zapatos.", en:"In a shop: ask the price of some shoes.", model:"Perdone, ¿cuánto cuestan estos zapatos? ¿Los tiene en el número 39?"},
 {q:"¿Qué te gusta hacer en tu tiempo libre?", en:"What do you like doing in your free time?", model:"Me gusta leer, ir al cine y montar en bicicleta."},
 {q:"¿Qué haces por la mañana antes de trabajar?", en:"What do you do in the morning before work?", model:"Me ducho, me visto y desayuno café con tostadas. Después salgo de casa."}
]
},
A2: {
read: [
 {title:"Correo de una amiga", text:"¡Hola, Emma!\n¿Qué tal todo? Yo estoy muy contenta porque el mes pasado empecé un trabajo nuevo en un hotel de Barcelona. Trabajo en la recepción y hablo inglés y francés todos los días. El horario es duro, a veces trabajo por la noche, pero mis compañeros son muy simpáticos. Ayer fui con ellos a la playa después del trabajo. ¿Cuándo vienes a visitarme? Tengo una habitación libre en mi piso.\nUn abrazo,\nClara", qs:[
  {q:"¿Dónde trabaja Clara ahora?", opts:["En una agencia de viajes.","En la recepción de un hotel.","En una escuela de idiomas."], a:1},
  {q:"¿Qué es lo negativo del trabajo?", opts:["Los compañeros.","El horario.","Los idiomas."], a:1},
  {q:"¿Qué hizo Clara ayer?", opts:["Trabajó por la noche.","Fue a la playa con sus compañeros.","Buscó un piso nuevo."], a:1},
  {q:"¿Qué le ofrece Clara a Emma?", opts:["Un trabajo en el hotel.","Una habitación en su piso.","Un billete de avión."], a:1}]},
 {title:"Anuncio: clases de cocina", text:"¿Quieres aprender a cocinar platos españoles?\nEn la escuela Sabores ofrecemos cursos de cocina para principiantes. Las clases son los martes y jueves de 18:00 a 20:00. Al final de cada clase, los alumnos cenan juntos lo que han preparado. Precio: 120 € al mes (ingredientes incluidos). Grupos de máximo 8 personas. Inscripción en nuestra web antes del 15 de septiembre.", qs:[
  {q:"¿Para quién son los cursos?", opts:["Para cocineros profesionales.","Para personas que empiezan a cocinar.","Para niños."], a:1},
  {q:"¿Qué hacen los alumnos al final de la clase?", opts:["Limpian la cocina.","Comen la comida que han hecho.","Compran los ingredientes."], a:1},
  {q:"¿Qué está incluido en el precio?", opts:["Los ingredientes.","Un libro de recetas.","Las bebidas."], a:0}]},
 {title:"Normas del gimnasio", text:"NORMAS DEL GIMNASIO\n1. Es obligatorio usar una toalla en las máquinas.\n2. No se puede comer en la sala de deporte.\n3. Los menores de 16 años solo pueden entrar con un adulto.\n4. Las taquillas se abren con la tarjeta de socio. Hay que vaciarlas al salir.\n5. Las clases de grupo se reservan por la aplicación hasta una hora antes.", qs:[
  {q:"¿Qué hay que llevar para usar las máquinas?", opts:["Una toalla.","Una botella de agua.","Zapatos especiales."], a:0},
  {q:"¿Cómo se reserva una clase de grupo?", opts:["En la recepción.","Por teléfono.","Por la aplicación."], a:2},
  {q:"Un chico de 14 años…", opts:["no puede entrar nunca.","puede entrar con un adulto.","puede entrar solo por la mañana."], a:1}]},
 {title:"Un blog de viajes", text:"El verano pasado mi novio y yo hicimos el Camino de Santiago. Empezamos en León y caminamos durante dos semanas, unos veinte kilómetros al día. Dormíamos en albergues, que son baratos pero a veces ruidosos. Lo mejor fue la gente: conocimos a personas de todo el mundo. Lo peor, el calor de agosto. El año que viene queremos hacer el Camino del Norte, que va por la costa y es más fresco.", qs:[
  {q:"¿Cuánto tiempo caminaron?", opts:["Dos días.","Una semana.","Dos semanas."], a:2},
  {q:"¿Qué es lo que más le gustó a la autora?", opts:["Los albergues.","Conocer a gente.","El paisaje."], a:1},
  {q:"¿Por qué quieren hacer el Camino del Norte?", opts:["Porque es más corto.","Porque hace menos calor.","Porque es más barato."], a:1, explain:"más fresco = cooler."}]},
 {title:"Aviso de la comunidad de vecinos", text:"Estimados vecinos:\nLes informamos de que el lunes 3 y el martes 4 de marzo se van a pintar las escaleras del edificio. Durante esos días el ascensor no funcionará de 9:00 a 14:00. Les pedimos que no dejen bicicletas ni carritos en el portal. Disculpen las molestias.\nLa administración", qs:[
  {q:"¿Qué van a hacer en el edificio?", opts:["Arreglar el ascensor.","Pintar las escaleras.","Limpiar el portal."], a:1},
  {q:"¿Qué no se puede hacer esos días?", opts:["Usar el ascensor por la mañana.","Entrar en el edificio.","Usar las escaleras."], a:0},
  {q:"¿Qué piden a los vecinos?", opts:["Que ayuden a pintar.","Que no dejen cosas en el portal.","Que paguen una cantidad."], a:1}]},
 {title:"Oferta de trabajo", text:"Se busca dependiente/a para librería en el centro de Salamanca. Requisitos: experiencia en atención al cliente, nivel alto de inglés y disponibilidad para trabajar los sábados. Se valora conocimiento de otros idiomas. Contrato de seis meses, jornada de 30 horas semanales. Enviar currículum con foto a empleo@libreriasol.es.", qs:[
  {q:"¿Qué es necesario para el puesto?", opts:["Hablar bien inglés.","Tener coche.","Saber de informática."], a:0},
  {q:"¿Cuánto dura el contrato?", opts:["Treinta horas.","Seis meses.","Un año."], a:1}]},
 {title:"Una receta: gazpacho", text:"Ingredientes: 1 kg de tomates maduros, 1 pimiento verde, 1 pepino, 1 diente de ajo, aceite de oliva, vinagre y sal.\nPreparación: Lava las verduras y córtalas en trozos. Ponlas en la batidora con el ajo, un poco de aceite, vinagre y sal. Bate todo bien. Pon el gazpacho en la nevera durante dos horas. Se toma frío, ideal para los días de calor.", qs:[
  {q:"¿Cómo se toma el gazpacho?", opts:["Caliente.","Frío.","Con pan caliente."], a:1},
  {q:"¿Qué hay que hacer primero?", opts:["Batir los tomates.","Lavar las verduras.","Poner el aceite en la nevera."], a:1}]},
 {title:"Cambio de horario del museo", text:"MUSEO DE BELLAS ARTES\nA partir del 1 de octubre, el museo cambia su horario: abrirá de martes a sábado de 10:00 a 19:00 y los domingos de 10:00 a 15:00. Los lunes permanecerá cerrado. La entrada será gratuita los domingos por la tarde para estudiantes y jubilados.", qs:[
  {q:"¿Qué día no se puede visitar el museo?", opts:["El lunes.","El sábado.","El domingo."], a:0},
  {q:"¿Quién no paga los domingos?", opts:["Todos los visitantes.","Los estudiantes y los jubilados.","Los niños."], a:1}]}
],
listen: [
 {title:"Un mensaje de voz", lines:[["Laura","Hola, Emma, soy Laura. Oye, al final la cena de mañana no es en mi casa, es en el restaurante italiano de la plaza, porque mi cocina está en obras. Quedamos a las nueve menos cuarto en la puerta. Si vas a llegar tarde, mándame un mensaje. ¡Hasta mañana!"]], qs:[
  {q:"¿Por qué cambian el lugar de la cena?", opts:["Porque el restaurante es más barato.","Porque están arreglando la cocina de Laura.","Porque viene más gente."], a:1},
  {q:"¿A qué hora quedan?", opts:["A las 8:45.","A las 9:15.","A las 9:00."], a:0}]},
 {title:"En la agencia de viajes", lines:[["Agente","¿En qué puedo ayudarle?"],["Cliente","Quería un vuelo a Lisboa para el 20 de mayo, por la mañana."],["Agente","Hay uno a las siete y media y otro a las once. El de las once es un poco más caro."],["Cliente","Prefiero el de las siete y media. Así tengo todo el día allí."]], qs:[
  {q:"¿Adónde quiere viajar el cliente?", opts:["A Londres.","A Lisboa.","A Lyon."], a:1},
  {q:"¿Qué vuelo elige?", opts:["El de las 7:30.","El de las 11:00.","Uno por la tarde."], a:0}]},
 {title:"Hablando del fin de semana", lines:[["Javi","¿Qué tal el fin de semana?"],["Paula","Pues muy bien. El sábado fuimos a la sierra a hacer senderismo, pero el domingo llovió todo el día y nos quedamos en casa viendo series."],["Javi","Yo estuve en la boda de mi prima. ¡Bailamos hasta las cuatro de la mañana!"]], qs:[
  {q:"¿Qué hizo Paula el domingo?", opts:["Hizo senderismo.","Se quedó en casa.","Fue a una boda."], a:1},
  {q:"¿Dónde estuvo Javi?", opts:["En la sierra.","En una boda.","En casa."], a:1}]},
 {title:"Anuncio en el aeropuerto", lines:[["Megafonía","Información para los pasajeros del vuelo IB 3412 con destino Ámsterdam: por motivos técnicos, el vuelo tiene un retraso de cuarenta y cinco minutos. La nueva hora de embarque es a las 16:30 por la puerta B22."]], qs:[
  {q:"¿Qué le pasa al vuelo?", opts:["Está cancelado.","Sale más tarde.","Cambia de destino."], a:1},
  {q:"¿Por qué puerta se embarca?", opts:["B12.","B22.","D22."], a:1}]},
 {title:"Buscando piso", lines:[["Agente","El piso tiene dos dormitorios, un baño y una cocina bastante grande. Está en un cuarto sin ascensor."],["Chica","Uf, ¿sin ascensor? ¿Y cuánto es el alquiler?"],["Agente","Seiscientos euros al mes, con la comunidad incluida."],["Chica","Es un buen precio. ¿Puedo verlo esta tarde?"]], qs:[
  {q:"¿Qué no le gusta a la chica?", opts:["El precio.","Que no hay ascensor.","La cocina."], a:1},
  {q:"¿Qué quiere hacer la chica?", opts:["Ver el piso hoy.","Pensarlo unos días.","Buscar otro piso."], a:0}]},
 {title:"En la farmacia", lines:[["Farmacéutico","Buenas tardes, dígame."],["Cliente","Hola. Desde ayer tengo tos y me duele un poco la garganta, pero no tengo fiebre."],["Farmacéutico","Le doy este jarabe. Tome una cucharada después de cada comida. Si en tres días no está mejor, vaya al médico."]], qs:[
  {q:"¿Qué síntomas tiene el cliente?", opts:["Fiebre y dolor de cabeza.","Tos y dolor de garganta.","Dolor de estómago."], a:1},
  {q:"¿Cuándo tiene que ir al médico?", opts:["Hoy mismo.","Si no mejora en tres días.","Mañana por la mañana."], a:1}]},
 {title:"Una entrevista en la radio", lines:[["Locutor","Hoy hablamos con Marta Gil, que abrió una librería en su pueblo hace cinco años. Marta, ¿por qué una librería?"],["Marta","Porque en el pueblo no había ninguna y a la gente le gusta leer. Ahora organizamos clubes de lectura y talleres para niños los sábados."]], qs:[
  {q:"¿Cuándo abrió Marta la librería?", opts:["Hace un año.","Hace cinco años.","Hace quince años."], a:1},
  {q:"¿Qué organizan los sábados?", opts:["Conciertos.","Talleres para niños.","Cursos de idiomas."], a:1}]},
 {title:"Reclamación en una tienda", lines:[["Clienta","Buenos días. Compré este abrigo la semana pasada y tiene un agujero en el bolsillo."],["Dependiente","Lo siento mucho. ¿Tiene el tique?"],["Clienta","Sí, aquí está. ¿Me lo pueden cambiar por otro?"],["Dependiente","Claro, o si prefiere, le devolvemos el dinero."]], qs:[
  {q:"¿Qué problema tiene el abrigo?", opts:["Es pequeño.","Tiene un agujero.","Es de otro color."], a:1},
  {q:"¿Qué necesita la clienta para cambiarlo?", opts:["El tique.","Su pasaporte.","La tarjeta de crédito."], a:0}]}
],
write: [
 {title:"Correo a un amigo: tu nuevo trabajo", kind:"text", prompt:"Has empezado un trabajo nuevo. Escribe un correo a un amigo (60–70 palabras).", checklist:["Saluda y pregunta cómo está.","Explica dónde trabajas y qué haces.","Cuenta qué hiciste el primer día.","Di qué te gusta y qué no te gusta.","Propón veros pronto y despídete."], minWords:60, model:"¡Hola, Diego!\n¿Qué tal estás? Te escribo para contarte que tengo trabajo nuevo. Trabajo en una empresa de energía en Róterdam y diseño paneles solares. El primer día conocí a mis compañeros y comimos juntos en un restaurante cerca de la oficina. Me gusta mucho el ambiente, pero el viaje en tren es un poco largo. ¿Quedamos el sábado para tomar algo?\nUn abrazo,\nEmma", modelEn:"Hi Diego! How are you? I'm writing to tell you I have a new job. I work for an energy company in Rotterdam and I design solar panels. On the first day I met my colleagues and we had lunch together near the office. I really like the atmosphere, but the train journey is a bit long. Shall we meet on Saturday for a drink? Hugs, Emma"},
 {title:"Tus últimas vacaciones", kind:"text", prompt:"Escribe un texto para un blog sobre tus últimas vacaciones (60–70 palabras).", checklist:["Dónde fuiste y con quién.","Cómo viajaste y dónde dormiste.","Qué hiciste.","Qué te gustó más.","Si quieres volver y por qué."], minWords:60, model:"El verano pasado fui a Andalucía con mi hermano. Viajamos en avión hasta Málaga y después alquilamos un coche. Dormimos en hoteles pequeños y baratos. Visitamos Sevilla, Córdoba y Granada, y comimos muchas tapas. Lo que más me gustó fue la Alhambra, ¡es increíble! Quiero volver el año que viene porque la gente es muy simpática y hace buen tiempo."},
 {title:"Mensaje a tu casero", kind:"text", prompt:"En tu piso hay un problema. Escribe un correo al propietario (60–70 palabras).", checklist:["Saluda de forma formal.","Explica el problema.","Di desde cuándo pasa.","Pide una solución.","Despídete de forma formal."], minWords:60, model:"Estimado señor Martínez:\nLe escribo porque la calefacción de mi piso no funciona. Desde el lunes no hay agua caliente y en casa hace mucho frío. Ya intenté encenderla varias veces, pero no funciona. ¿Podría enviar a un técnico esta semana? Estoy en casa por las tardes a partir de las cinco.\nMuchas gracias.\nUn saludo,\nEmma de Vries"},
 {title:"Una persona importante", kind:"text", prompt:"Escribe sobre una persona importante en tu vida (60–70 palabras).", checklist:["Quién es y cómo la conociste.","Cómo es (físico y carácter).","Qué hacéis juntos.","Por qué es importante para ti."], minWords:60, model:"Una persona muy importante para mí es mi abuela Ria. Tiene ochenta años, es bajita y tiene el pelo blanco. Es muy alegre y paciente. Cuando era pequeña, pasaba los veranos en su casa y ella me enseñó a cocinar y a montar en bicicleta. Ahora la visito todos los domingos y tomamos café juntas. Es importante para mí porque siempre me escucha."},
 {title:"Responder a un anuncio", kind:"text", prompt:"Has visto un anuncio: «Buscamos voluntarios para un festival de música». Escribe un correo (60–70 palabras).", checklist:["Saluda de forma formal.","Di dónde viste el anuncio.","Preséntate brevemente.","Explica por qué quieres participar y cuándo puedes.","Despídete."], minWords:60, model:"Buenos días:\nHe visto en vuestra página web que buscáis voluntarios para el festival de música. Me llamo Emma, tengo 28 años y soy holandesa. Hablo inglés, neerlandés y un poco de español. Me encanta la música y me gustaría conocer a gente nueva. Puedo ayudar todos los días del festival, sobre todo por las tardes.\nEspero vuestra respuesta.\nUn saludo,\nEmma"}
],
speak: [
 {q:"¿Qué hiciste el fin de semana pasado?", en:"What did you do last weekend?", model:"El sábado fui al mercado y por la tarde quedé con unos amigos. El domingo descansé y leí un libro."},
 {q:"Háblame de tu trabajo o de tus estudios.", en:"Tell me about your work or studies.", model:"Trabajo como ingeniera en una empresa de energía. Me gusta porque es un trabajo interesante y mis compañeros son simpáticos, aunque a veces tengo mucho estrés."},
 {q:"¿Cómo era tu vida cuando eras pequeño o pequeña?", en:"What was your life like when you were a child?", model:"Cuando era pequeña vivía en un pueblo. Iba al colegio en bicicleta y por las tardes jugaba en la calle con mis amigos."},
 {q:"¿Cuál es el mejor viaje que has hecho?", en:"What's the best trip you've done?", model:"El mejor viaje fue a México hace dos años. Visité la capital y la costa. Me encantó la comida y la gente."},
 {q:"¿Qué vas a hacer el próximo verano?", en:"What are you going to do next summer?", model:"El próximo verano voy a ir a España para hacer un curso de español. Después quiero visitar Barcelona."},
 {q:"Describe tu ciudad. ¿Qué te gusta y qué no?", en:"Describe your city. What do you like and dislike?", model:"Vivo en Delft, una ciudad pequeña con canales y edificios antiguos. Me gusta porque es tranquila y bonita, pero llueve mucho."},
 {q:"¿Qué haces para estar en forma?", en:"What do you do to keep fit?", model:"Voy en bicicleta a todas partes y nado dos veces por semana. También intento comer mucha fruta y verdura."},
 {q:"¿Prefieres vivir en la ciudad o en el campo? ¿Por qué?", en:"Do you prefer living in the city or the countryside? Why?", model:"Prefiero vivir en la ciudad porque hay más cosas que hacer, como cines y restaurantes. Pero me gusta ir al campo los fines de semana."},
 {q:"¿Qué tiempo hace en tu país en invierno?", en:"What's the weather like in your country in winter?", model:"En Holanda el invierno es frío y gris. Llueve mucho y hace viento. A veces nieva un poco."},
 {q:"Cuéntame una fiesta típica de tu país.", en:"Tell me about a typical festival in your country.", model:"En Holanda celebramos el Día del Rey el 27 de abril. La gente se viste de naranja y hay mercadillos en las calles."},
 {q:"¿Qué te gusta hacer cuando tienes tiempo libre?", en:"What do you like doing in your free time?", model:"Cuando tengo tiempo libre me gusta cocinar para mis amigos, ir a conciertos y pasear por la playa."},
 {q:"¿Cómo celebraste tu último cumpleaños?", en:"How did you celebrate your last birthday?", model:"Lo celebré con una cena en casa. Vinieron mis amigos y mi familia, y comimos una tarta de chocolate."},
 {q:"¿Has estado alguna vez en España o en Latinoamérica?", en:"Have you ever been to Spain or Latin America?", model:"Sí, he estado en España dos veces: en Madrid y en Valencia. Todavía no he estado en Latinoamérica."},
 {q:"En un hotel: tu habitación tiene un problema. Explícalo en recepción.", en:"At a hotel: your room has a problem. Explain it at reception.", model:"Perdone, en mi habitación no funciona el aire acondicionado y hace mucho calor. ¿Puede enviar a alguien o cambiarme de habitación?"},
 {q:"En un restaurante: pide la comida y pregunta por un plato sin carne.", en:"In a restaurant: order and ask for a dish without meat.", model:"Buenas noches. ¿Tienen algún plato vegetariano? Entonces, de primero quiero la ensalada y de segundo la tortilla. Y agua sin gas, por favor."},
 {q:"Llamas a un amigo para invitarle al cine. Propón día y hora.", en:"You call a friend to invite them to the cinema. Suggest a day and time.", model:"¡Hola, Pablo! ¿Te apetece ir al cine el viernes? Hay una película nueva muy buena. ¿Quedamos a las ocho en la puerta del cine?"},
 {q:"¿Qué cosas haces normalmente un día de trabajo?", en:"What do you usually do on a work day?", model:"Me levanto a las siete, desayuno y voy a la oficina en bicicleta. Tengo reuniones por la mañana y por la tarde trabajo en mis proyectos."},
 {q:"¿Qué cosas de tu casa te gustan más?", en:"What do you like most about your home?", model:"Lo que más me gusta es el salón, porque es grande y tiene mucha luz. También me gusta mi balcón con plantas."},
 {q:"¿Qué aprendiste a hacer el año pasado?", en:"What did you learn to do last year?", model:"El año pasado aprendí a hacer pan y empecé a estudiar español. También aprendí a jugar al pádel."},
 {q:"¿Qué ropa te pones para una fiesta?", en:"What do you wear to a party?", model:"Para una fiesta me pongo un vestido negro o unos pantalones elegantes con una camisa. Y siempre llevo zapatos cómodos para bailar."},
 {q:"¿Cómo te comunicas con tu familia y tus amigos?", en:"How do you keep in touch with family and friends?", model:"Normalmente mando mensajes por el móvil. Con mis padres hago una videollamada todos los domingos."},
 {q:"¿Qué comida de tu país recomiendas a un turista?", en:"Which food from your country do you recommend to a tourist?", model:"Recomiendo probar los stroopwafels, que son galletas con caramelo, y el arenque fresco, aunque no le gusta a todo el mundo."},
 {q:"Compara tu país con España.", en:"Compare your country with Spain.", model:"Holanda es más pequeña que España y hace más frío. En España la gente cena más tarde, a las nueve o a las diez, y en Holanda cenamos a las seis."},
 {q:"¿Qué planes tienes para aprender español?", en:"What are your plans for learning Spanish?", model:"Quiero practicar todos los días con esta aplicación y el año que viene voy a hacer el examen DELE A2."}
]
}
};
/* Extra sets, added in batch 2. Original practice material, not official exam questions. */
(function(){const X=window.EXAM;
X.A1.read.push(
 {title:"Clases de yoga", text:"CLASES DE YOGA EN EL PARQUE\nTodos los sábados a las 10:00, junto al lago.\nGratis. Trae tu esterilla y una botella de agua.\nSi llueve, la clase es en el polideportivo.", qs:[
  {q:"¿Cuánto cuesta la clase?", opts:["Nada.","10 euros.","Un euro."], a:0},
  {q:"¿Dónde es la clase si llueve?", opts:["Junto al lago.","En el polideportivo.","No hay clase."], a:1}]},
 {title:"Mensaje de Luis", text:"Hola, Carmen: estoy en el supermercado. ¿Necesitamos algo para la cena? Compro tomates, pan y queso. ¿Quieres vino o cerveza? Contesta pronto, por favor. Luis", qs:[
  {q:"¿Dónde está Luis?", opts:["En casa.","En el supermercado.","En el restaurante."], a:1},
  {q:"¿Qué pregunta Luis?", opts:["Qué bebida quiere Carmen.","A qué hora es la cena.","Dónde está el queso."], a:0}]},
 {title:"Se vende", text:"SE VENDE sofá de tres plazas, color gris, casi nuevo. 150 €. Solo por las tardes. Tel. 654 321 987 (Ana).", qs:[
  {q:"¿Cómo está el sofá?", opts:["Roto.","Casi nuevo.","Muy viejo."], a:1},
  {q:"¿Cuándo puedes llamar a Ana?", opts:["Por la mañana.","Por la tarde.","Por la noche."], a:1}]},
 {title:"Normas del hotel", text:"Desayuno: de 7:00 a 10:00 en el comedor.\nLa habitación debe quedar libre antes de las 12:00.\nNo se puede fumar en las habitaciones.\nRecepción abierta 24 horas.", qs:[
  {q:"¿Hasta qué hora hay desayuno?", opts:["Hasta las 7:00.","Hasta las 10:00.","Hasta las 12:00."], a:1},
  {q:"¿Qué está prohibido?", opts:["Fumar en la habitación.","Desayunar en el comedor.","Llamar a recepción."], a:0}]},
 {title:"Mi barrio", text:"Vivo en un barrio pequeño y tranquilo. Hay una panadería, una farmacia y un parque con muchos árboles. No hay cine, pero hay un autobús al centro cada diez minutos. Me gusta mucho mi barrio.", qs:[
  {q:"¿Qué NO hay en el barrio?", opts:["Una farmacia.","Un cine.","Un parque."], a:1},
  {q:"¿Cada cuánto pasa el autobús?", opts:["Cada cinco minutos.","Cada diez minutos.","Cada hora."], a:1}]},
 {title:"Excursión del colegio", text:"Queridas familias:\nEl viernes 12 vamos de excursión al zoo. El autobús sale del colegio a las 9:00 y volvemos a las 16:00. Los niños necesitan comida, agua y ropa cómoda. El precio es 15 €.\nLa dirección", qs:[
  {q:"¿Adónde van los niños?", opts:["Al museo.","Al zoo.","A la playa."], a:1},
  {q:"¿A qué hora vuelven?", opts:["A las 9:00.","A las 15:00.","A las 16:00."], a:2}]}
);
X.A1.listen.push(
 {title:"En el autobús", lines:[["Chica","Perdone, ¿este autobús va a la playa?"],["Conductor","No, este va al centro. Para la playa, coja el número siete."]], qs:[
  {q:"¿Qué autobús va a la playa?", opts:["Este autobús.","El número siete.","El número diez."], a:1}]},
 {title:"Llamada a una amiga", lines:[["Elena","¿Diga?"],["Marta","Hola, Elena, soy Marta. ¿Estás en casa?"],["Elena","No, estoy en la biblioteca. Estudio para el examen de mañana."],["Marta","Vale, te llamo esta noche."]], qs:[
  {q:"¿Dónde está Elena?", opts:["En casa.","En la biblioteca.","En el examen."], a:1},
  {q:"¿Cuándo llama Marta otra vez?", opts:["Mañana.","Esta noche.","Ahora."], a:1}]},
 {title:"La hora", lines:[["Hombre","Perdona, ¿qué hora es?"],["Mujer","Son las cinco menos diez."],["Hombre","Gracias. Mi tren sale a las cinco y cuarto."]], qs:[
  {q:"¿Qué hora es?", opts:["Las 4:50.","Las 5:10.","Las 5:15."], a:0},
  {q:"¿A qué hora sale el tren?", opts:["A las 4:50.","A las 5:15.","A las 5:45."], a:1}]},
 {title:"En la frutería", lines:[["Frutero","¿Qué le pongo?"],["Señora","Un kilo de manzanas y medio kilo de fresas."],["Frutero","Son cuatro euros con cincuenta."]], qs:[
  {q:"¿Cuántas fresas compra?", opts:["Un kilo.","Medio kilo.","Dos kilos."], a:1},
  {q:"¿Cuánto paga?", opts:["4,15 €.","4,50 €.","5,40 €."], a:1}]},
 {title:"Gustos", lines:[["Ana","¿Te gusta el fútbol?"],["Tom","No mucho. Prefiero el tenis. ¿Y a ti?"],["Ana","A mí me encanta el baloncesto."]], qs:[
  {q:"¿Qué deporte prefiere Tom?", opts:["El fútbol.","El tenis.","El baloncesto."], a:1}]},
 {title:"Aviso en el museo", lines:[["Megafonía","Señores visitantes, el museo cierra en quince minutos. Por favor, vayan a la salida. Gracias."]], qs:[
  {q:"¿Qué pasa en quince minutos?", opts:["Empieza una visita.","Cierra el museo.","Abre la cafetería."], a:1}]}
);
X.A1.write.push(
 {title:"Formulario: gimnasio", kind:"form", prompt:"Te apuntas a un gimnasio. Completa la ficha.", fields:["Nombre","Fecha de nacimiento","Dirección","Teléfono","¿Qué deportes te gustan?","¿Qué horario prefieres?"], model:"Nombre: Emma de Vries\nFecha de nacimiento: 3 de mayo de 1997\nDirección: calle Luna, 8, Valencia\nTeléfono: 612 345 678\n¿Qué deportes te gustan? La natación y el yoga.\n¿Qué horario prefieres? Por la tarde, después de las seis."},
 {title:"Tu fin de semana", kind:"text", prompt:"Escribe un mensaje a un amigo sobre tus planes para el fin de semana (25–35 palabras).", checklist:["Saluda.","Di qué vas a hacer el sábado.","Di qué vas a hacer el domingo.","Invita a tu amigo a algo.","Despídete."], minWords:25, model:"¡Hola, Pablo!\nEl sábado voy a ir al mercado y por la tarde voy a jugar al tenis. El domingo voy a comer con mi familia. ¿Quieres ir al cine el domingo por la noche?\nUn abrazo,\nEmma"}
);
X.A1.speak.push(
 {q:"¿Qué estudias o dónde trabajas?", en:"What do you study or where do you work?", model:"Estudio ingeniería en la universidad de Delft."},
 {q:"¿Tienes hermanos?", en:"Do you have brothers or sisters?", model:"Sí, tengo una hermana mayor. Se llama Lotte y vive en Ámsterdam."},
 {q:"¿Qué desayunas normalmente?", en:"What do you usually have for breakfast?", model:"Normalmente desayuno un café con leche y pan con queso."},
 {q:"¿Cuál es tu estación favorita? ¿Por qué?", en:"What's your favourite season? Why?", model:"Mi estación favorita es el verano, porque hace calor y tengo vacaciones."},
 {q:"¿Qué haces los lunes?", en:"What do you do on Mondays?", model:"Los lunes trabajo todo el día y por la tarde voy a clase de español."},
 {q:"¿Qué hay en tu habitación?", en:"What's in your bedroom?", model:"En mi habitación hay una cama, un armario, una mesa y muchos libros."},
 {q:"En una tienda: quieres una camiseta en otra talla. Pídela.", en:"In a shop: you want a T-shirt in another size. Ask for it.", model:"Perdone, ¿tiene esta camiseta en la talla M?"},
 {q:"Presenta a un amigo a otra persona.", en:"Introduce a friend to someone.", model:"Mira, te presento a mi amigo Luis. Es de Valencia y es profesor."},
 {q:"¿Qué te gusta de tu ciudad?", en:"What do you like about your town?", model:"Me gustan los canales y las bicicletas. Es una ciudad tranquila."},
 {q:"¿Qué vas a hacer esta noche?", en:"What are you going to do tonight?", model:"Esta noche voy a cenar en casa y a ver una película."}
);
X.A2.read.push(
 {title:"Una experiencia en Madrid", text:"El año pasado viví seis meses en Madrid con una familia española. Al principio fue difícil, porque hablaban muy rápido y cenaban muy tarde, a las diez. Pero después me acostumbré. Los fines de semana visitaba museos y salía con otros estudiantes. Lo que más eché de menos fue la bicicleta: en Madrid hay muchas cuestas.", qs:[
  {q:"¿Qué fue difícil al principio?", opts:["La comida.","Entender a la familia y los horarios.","Encontrar casa."], a:1},
  {q:"¿Qué hacía los fines de semana?", opts:["Trabajaba en un museo.","Visitaba museos y salía con estudiantes.","Montaba en bicicleta."], a:1},
  {q:"¿Por qué no usaba la bicicleta?", opts:["Porque era cara.","Porque en Madrid hay muchas cuestas.","Porque no tenía tiempo."], a:1, explain:"cuesta = slope, hill."}]},
 {title:"Correo de la academia", text:"Estimada alumna:\nLe informamos de que su curso de español empieza el lunes 7 de octubre. Las clases son de lunes a jueves, de 9:30 a 13:30. El primer día, por favor, venga a las 9:00 para hacer una prueba de nivel. Recuerde traer su pasaporte para la matrícula.\nUn saludo,\nAcademia Sol", qs:[
  {q:"¿Por qué tiene que llegar pronto el primer día?", opts:["Para pagar el curso.","Para hacer una prueba de nivel.","Para conocer a los profesores."], a:1},
  {q:"¿Qué tiene que llevar?", opts:["Su pasaporte.","Un diccionario.","Una foto."], a:0}]},
 {title:"Reseña de un restaurante", text:"Fuimos a cenar a La Taberna el sábado. La comida estaba buenísima, sobre todo el arroz negro. El servicio, sin embargo, fue muy lento: esperamos cuarenta minutos el segundo plato. El precio es razonable, unos 25 euros por persona. Volveremos, pero un día entre semana.", qs:[
  {q:"¿Qué fue lo peor?", opts:["La comida.","El precio.","El tiempo de espera."], a:2},
  {q:"¿Cuándo quieren volver?", opts:["Otro sábado.","Un día entre semana.","Nunca."], a:1}]},
 {title:"Anuncio de intercambio", text:"Me llamo Iñaki, soy de Bilbao y vivo en Utrecht desde hace dos años. Busco a alguien para hacer intercambio de idiomas: yo te ayudo con el español y tú me ayudas con el neerlandés. Podemos quedar una vez por semana en una cafetería del centro. Tengo tiempo los martes y jueves por la tarde.", qs:[
  {q:"¿Qué idioma quiere aprender Iñaki?", opts:["Inglés.","Neerlandés.","Español."], a:1},
  {q:"¿Cuándo puede quedar?", opts:["Los fines de semana.","Los martes y jueves por la tarde.","Todos los días."], a:1}]},
 {title:"Noticia local", text:"Ayer por la tarde se inauguró la nueva biblioteca del barrio de San Pedro. El edificio, que antes era una fábrica de chocolate, tiene tres plantas, una sala infantil y una cafetería. Durante el primer mes, la biblioteca abrirá también los domingos por la mañana.", qs:[
  {q:"¿Qué era antes el edificio?", opts:["Un colegio.","Una fábrica de chocolate.","Una cafetería."], a:1},
  {q:"¿Qué es especial durante el primer mes?", opts:["Abre los domingos por la mañana.","Es gratis.","Cierra los lunes."], a:0}]},
 {title:"Instrucciones: alquiler de bicicletas", text:"1. Descarga la aplicación y regístrate.\n2. Escanea el código de la bicicleta.\n3. Los primeros 30 minutos cuestan 0,50 €; después, 1 € cada media hora.\n4. Deja la bicicleta en cualquier estación de la ciudad.\nAtención: es obligatorio tener 16 años o más.", qs:[
  {q:"¿Cuánto cuesta usar la bici una hora?", opts:["0,50 €.","1,50 €.","2 €."], a:1, explain:"0,50 € for the first 30 minutes + 1 € for the next 30."},
  {q:"¿Dónde hay que dejar la bicicleta?", opts:["Donde la cogiste.","En una estación de la ciudad.","En casa."], a:1}]}
);
X.A2.listen.push(
 {title:"¿Qué tal las vacaciones?", lines:[["Rosa","¿Qué tal las vacaciones en Italia?"],["Pedro","Genial. Estuvimos diez días en Roma y Florencia. Comimos muy bien, pero hizo muchísimo calor."],["Rosa","¿Y el hotel?"],["Pedro","Pequeño pero muy céntrico. Fuimos andando a todas partes."]], qs:[
  {q:"¿Qué fue lo negativo del viaje?", opts:["La comida.","El calor.","El hotel."], a:1},
  {q:"¿Cómo se movían por la ciudad?", opts:["En metro.","A pie.","En taxi."], a:1}]},
 {title:"En la consulta", lines:[["Médico","¿Qué le pasa?"],["Paciente","Ayer jugué al fútbol y me caí. Ahora me duele mucho el tobillo."],["Médico","A ver… Creo que no está roto. Póngase hielo y descanse tres días. Nada de deporte esta semana."]], qs:[
  {q:"¿Qué le pasó al paciente?", opts:["Se cayó jugando al fútbol.","Se cortó en la cocina.","Tuvo un accidente de coche."], a:0},
  {q:"¿Qué le recomienda el médico?", opts:["Hacer una radiografía.","Hielo y descanso.","Tomar antibióticos."], a:1}]},
 {title:"Mensaje del casero", lines:[["Casero","Hola, Emma, soy Andrés, el propietario. Te llamo porque el jueves por la mañana va a ir el fontanero a arreglar la ducha. ¿Puedes estar en casa entre las nueve y las once? Si no, déjame las llaves en el bar de abajo. Gracias."]], qs:[
  {q:"¿Qué van a arreglar?", opts:["La cocina.","La ducha.","La ventana."], a:1},
  {q:"¿Qué puede hacer Emma si no está en casa?", opts:["Llamar al fontanero.","Dejar las llaves en el bar.","Cambiar el día."], a:1}]},
 {title:"La infancia de mi abuela", lines:[["Abuela","Cuando era pequeña, vivíamos en un pueblo sin coches. Íbamos andando al colegio, que estaba a tres kilómetros. Por las tardes ayudaba a mi madre en la tienda. No teníamos televisión, pero escuchábamos la radio todas las noches."]], qs:[
  {q:"¿Cómo iba al colegio?", opts:["En autobús.","Andando.","En bicicleta."], a:1},
  {q:"¿Qué hacía por las tardes?", opts:["Veía la televisión.","Ayudaba en la tienda.","Jugaba en la calle."], a:1}]},
 {title:"Anuncio en el tren", lines:[["Megafonía","Señores viajeros, próxima estación: Zaragoza. Les recordamos que en este tren hay servicio de cafetería en el coche número cuatro. La llegada a Barcelona está prevista con quince minutos de retraso."]], qs:[
  {q:"¿Dónde está la cafetería?", opts:["En el coche 4.","En el coche 14.","En la estación."], a:0},
  {q:"¿Qué pasa con la llegada a Barcelona?", opts:["Es a la hora prevista.","Hay un retraso de 15 minutos.","Está cancelada."], a:1}]},
 {title:"Buscando trabajo", lines:[["Entrevistadora","¿Tiene experiencia con clientes?"],["Candidato","Sí, trabajé dos años en una tienda de ropa en Ámsterdam y el verano pasado en un hotel en Málaga."],["Entrevistadora","¿Y qué idiomas habla?"],["Candidato","Neerlandés, inglés y español. Ahora estoy aprendiendo francés."]], qs:[
  {q:"¿Dónde trabajó el verano pasado?", opts:["En una tienda en Ámsterdam.","En un hotel en Málaga.","En una oficina."], a:1},
  {q:"¿Qué idioma está aprendiendo ahora?", opts:["Español.","Inglés.","Francés."], a:2}]}
);
X.A2.write.push(
 {title:"Un día especial", kind:"text", prompt:"Escribe sobre un día especial de tu vida (60–70 palabras).", checklist:["Qué día fue y dónde estabas.","Con quién estabas.","Qué pasó.","Cómo te sentiste.","Por qué lo recuerdas."], minWords:60, model:"Un día muy especial fue el día de mi graduación, hace dos años. Estaba en Delft con mis padres y mi hermana. Por la mañana recibí el título y después comimos todos juntos en un restaurante junto al canal. Hacía sol y todos estábamos muy contentos. Lo recuerdo porque fue el final de cinco años de mucho trabajo."},
 {title:"Correo para cambiar una cita", kind:"text", prompt:"Tienes una cita con tu profesora de español, pero no puedes ir. Escríbele (60–70 palabras).", checklist:["Saluda.","Explica que no puedes ir y por qué.","Pide disculpas.","Propón otro día y otra hora.","Despídete."], minWords:60, model:"Hola, Lucía:\nTe escribo porque mañana no puedo ir a nuestra clase de las cinco. Mi jefe ha organizado una reunión importante a la misma hora y tengo que estar. Lo siento mucho. ¿Podemos hacer la clase el jueves a la misma hora o el viernes por la mañana? Dime qué te va mejor.\nMuchas gracias y un saludo,\nEmma"},
 {title:"Comparar tu país y España", kind:"text", prompt:"Un amigo español quiere vivir en tu país. Escríbele sobre las diferencias (60–70 palabras).", checklist:["Saluda.","Compara el clima.","Compara los horarios (comidas, trabajo).","Da un consejo.","Despídete."], minWords:60, model:"¡Hola, Javi!\nQué bien que quieres venir a Holanda. Aquí hace más frío que en España y llueve mucho, así que necesitas un buen abrigo. Los horarios también son diferentes: comemos a las doce y media y cenamos a las seis. Mi consejo: compra una bicicleta, porque todo el mundo va en bici.\nUn abrazo,\nEmma"}
);
X.A2.speak.push(
 {q:"¿Qué hiciste ayer?", en:"What did you do yesterday?", model:"Ayer trabajé hasta las cinco, después fui al supermercado y por la noche cené con una amiga."},
 {q:"¿Qué has hecho hoy?", en:"What have you done today?", model:"Hoy me he levantado temprano, he ido a clase y he estudiado español una hora."},
 {q:"¿Cómo era tu colegio?", en:"What was your school like?", model:"Mi colegio era pequeño y estaba cerca de mi casa. Los profesores eran simpáticos y tenía muchos amigos."},
 {q:"¿Has estado alguna vez en un país de habla hispana?", en:"Have you ever been to a Spanish-speaking country?", model:"Sí, he estado en España y en México. Nunca he estado en Argentina, pero quiero ir."},
 {q:"¿Qué hacías los veranos cuando eras pequeño o pequeña?", en:"What did you do in summer as a child?", model:"Cuando era pequeña íbamos a la playa con mis abuelos. Nadábamos todos los días y comíamos helados."},
 {q:"Cuéntame tu mejor regalo.", en:"Tell me about your best present.", model:"Mi mejor regalo fue una bicicleta roja. Me la regalaron mis padres cuando cumplí diez años."},
 {q:"¿Cómo has aprendido los idiomas que hablas?", en:"How have you learned the languages you speak?", model:"El inglés lo aprendí en el colegio y viendo series. El español lo estoy aprendiendo con clases y una aplicación."},
 {q:"En una tienda: quieres devolver algo. Explica por qué.", en:"In a shop: you want to return something. Explain why.", model:"Hola, compré estos pantalones ayer, pero me quedan pequeños. ¿Puedo cambiarlos por una talla más grande o devolverlos?"},
 {q:"Describe tu casa ideal.", en:"Describe your ideal home.", model:"Mi casa ideal es una casa con jardín cerca del mar. Tiene una cocina grande, mucha luz y una terraza para desayunar."},
 {q:"¿Qué cosas haces para cuidar el medio ambiente?", en:"What do you do to look after the environment?", model:"Voy en bicicleta, reciclo el plástico y el papel, y intento comprar menos ropa."}
);
})();
