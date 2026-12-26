/* Gramática: ejercicios de elegir. Fila: hanzi con _ | pinyin con ___ | correcta/otras (pinyin) | español | explicación. La primera opción es la correcta.
   La respuesta en hanzi va en el primer campo entre corchetes: 三[本]书 */
window.DRILLS={
cl:`三[本]书|sān ___ shū|běn/zhāng/gè rén|tres libros|běn: libros, cuadernos y revistas.
两[张]票|liǎng ___ piào|zhāng/běn/bēi|dos billetes|zhāng: cosas planas, como billetes, papel, mesas y fotos.
一[杯]咖啡|yì ___ kāfēi|bēi/wǎn/tiáo|un café (una taza)|bēi: vasos y tazas.
一[瓶]水|yì ___ shuǐ|píng/zhāng/jiàn|una botella de agua|píng: botellas.
三[个]人|sān ___ rén|gè/běn/zhī|tres personas|gè es el clasificador general y sirve también para personas.
一[只]猫|yì ___ māo|zhī/tiáo/liàng|un gato|zhī: la mayoría de los animales, y una de dos cosas iguales.
两[条]鱼|liǎng ___ yú|tiáo/bēi/běn|dos peces|tiáo: cosas largas y flexibles, como peces, pantalones, ríos y calles.
一[条]裤子|yì ___ kùzi|tiáo/jiàn/shuāng|un pantalón|tiáo: pantalones y faldas. Las camisas llevan jiàn.
一[件]衣服|yí ___ yīfu|jiàn/tiáo/liàng|una prenda de ropa|jiàn: prendas de la parte de arriba y ropa en general.
一[双]鞋|yì ___ xié|shuāng/gè/tiáo|un par de zapatos|shuāng: pares, como zapatos, calcetines y palillos.
两[辆]车|liǎng ___ chē|liàng/jiàn/zhī|dos coches|liàng: vehículos con ruedas.
一[碗]米饭|yì ___ mǐfàn|wǎn/bēi/píng|un cuenco de arroz|wǎn: cuencos.
三[块]钱|sān ___ qián|kuài/zhāng/gè|tres yuanes|kuài: yuanes al hablar, y trozos.
一[家]饭馆|yì ___ fànguǎn|jiā/běn/zhāng|un restaurante|jiā: tiendas, restaurantes y empresas.
一[位]老师|yí ___ lǎoshī|wèi/zhī/tiáo|un profesor (con respeto)|wèi: personas, con cortesía.
一[张]桌子|yì ___ zhuōzi|zhāng/bǎ/tiáo|una mesa|zhāng: cosas con superficie plana, como mesas y camas.
一[把]椅子|yì ___ yǐzi|bǎ/zhāng/běn|una silla|bǎ: cosas que se agarran, como sillas, paraguas y cuchillos.
这[次]|zhè ___|cì/běn/jiàn|esta vez|cì: veces que ocurre algo.
一[把]伞|yì ___ sǎn|bǎ/bēi/shuāng|un paraguas|bǎ: cosas con mango.
两[片]面包|liǎng ___ miànbāo|piàn/bēi/liàng|dos rebanadas de pan|piàn: rebanadas, láminas y pastillas.
一[封]信|yì ___ xìn|fēng/běn/tiáo|una carta|fēng: cartas y correos electrónicos.
两[本]词典|liǎng ___ cídiǎn|běn/zhāng/fēng|dos diccionarios|běn: todo lo que está encuadernado.
一[台]电脑|yì ___ diànnǎo|tái/liàng/bǎ|un ordenador|tái: máquinas y aparatos, como ordenadores y televisores.
一[朵]花|yì ___ huā|duǒ/tái/kuài|una flor|duǒ: flores y nubes.
一[棵]树|yì ___ shù|kē/duǒ/tái|un árbol|kē: árboles y plantas.
一[辆]自行车|yí ___ zìxíngchē|liàng/bǎ/tiáo|una bicicleta|liàng: vehículos con ruedas.
一[条]路|yì ___ lù|tiáo/zhāng/jiā|una calle|tiáo: cosas largas, también calles y ríos.
一[张]照片|yì ___ zhàopiàn|zhāng/běn/tiáo|una foto|zhāng: cosas planas.
一[件]事|yí ___ shì|jiàn/tiáo/zhāng|un asunto|jiàn: también se usa con shì, «asunto».
一[家]公司|yì ___ gōngsī|jiā/zhāng/tái|una empresa|jiā: negocios, como tiendas, restaurantes y empresas.
一[双]筷子|yì ___ kuàizi|shuāng/bǎ/tiáo|unos palillos|shuāng: cosas que van de dos en dos.
两[斤]苹果|liǎng ___ píngguǒ|jīn/tiáo/zhāng|un kilo de manzanas|jīn: medio kilo. Dos jīn son un kilo.
一[块]蛋糕|yí ___ dàngāo|kuài/tiáo/bǎ|un trozo de tarta|kuài: trozos. También es la forma hablada de decir «yuan».
一[节]课|yì ___ kè|jié/zhāng/tái|una clase|jié: clases, como partes del horario.
三[层]楼|sān ___ lóu|céng/tiáo/zhī|tres pisos (de altura)|céng: pisos o capas.`,
part:`你是老师[吗]？|Nǐ shì lǎoshī ___?|ma/ne/ba|¿Eres profesor?|ma al final convierte la frase en una pregunta de sí o no.
我很好，你[呢]？|Wǒ hěn hǎo, nǐ ___?|ne/ma/le|Estoy bien, ¿y tú?|ne devuelve la pregunta: ¿y tú?
我们走[吧]！|Wǒmen zǒu ___!|ba/ma/ne|¡Vámonos!|ba al final hace una propuesta.
我[不]喝咖啡。|Wǒ ___ hē kāfēi.|bù/méi/bié|No bebo café (nunca).|bù niega hábitos, el presente y el futuro.
我[没]有车。|Wǒ ___ yǒu chē.|méi/bù/bié|No tengo coche.|yǒu (tener) se niega siempre con méi.
昨天我[没]去。|Zuótiān wǒ ___ qù.|méi/bú/bié|Ayer no fui.|El pasado se niega con méi, sin le.
我吃[了]一个苹果。|Wǒ chī ___ yí ge píngguǒ.|le/de/ma|Me comí una manzana.|le detrás del verbo: acción terminada.
你去[过]中国吗？|Nǐ qù ___ Zhōngguó ma?|guo/zhe/de|¿Has estado alguna vez en China?|guo: experiencia, «alguna vez».
这是我[的]书。|Zhè shì wǒ ___ shū.|de/ge/le|Este es mi libro.|de une al dueño con la cosa: wǒ de.
他[在]吃饭。|Tā ___ chī fàn.|zài/shì/yǒu|Está comiendo.|zài delante del verbo: estar haciendo algo.
我[在]家。|Wǒ ___ jiā.|zài/shì/yǒu|Estoy en casa.|zài también es «estar en» un lugar.
桌子上[有]一本书。|Zhuōzi shang ___ yì běn shū.|yǒu/zài/shì|Hay un libro en la mesa.|«Hay» se dice yǒu: lugar + yǒu + cosa.
[别]说话！|___ shuōhuà!|Bié/Bù/Méi|¡No hables!|bié: orden negativa.
我[会]说中文。|Wǒ ___ shuō Zhōngwén.|huì/yǒu/bǐ|Sé hablar chino.|huì: saber hacer algo que se ha aprendido.
这里[可以]拍照吗？|Zhèlǐ ___ pāizhào ma?|kěyǐ/huì/xiǎng|¿Se pueden hacer fotos aquí?|kěyǐ: permiso.
我[想]喝茶。|Wǒ ___ hē chá.|xiǎng/huì/shì|Me apetece beber té.|xiǎng + verbo: querer, apetecer.
他[比]我高。|Tā ___ wǒ gāo.|bǐ/hé/gēn|Es más alto que yo.|A bǐ B + adjetivo: A es más … que B, sin hěn.
我们[都]是学生。|Wǒmen ___ shì xuésheng.|dōu/hé/gēn|Todos somos estudiantes.|dōu (todos) va detrás del sujeto y delante del verbo.
我[也]喜欢。|Wǒ ___ xǐhuan.|yě/hé/gēn|A mí también me gusta.|yě (también) va siempre delante del verbo.
太贵[了]！|Tài guì ___!|le/ma/de|¡Es demasiado caro!|tài … le: demasiado, o «¡qué …!».
外面下雨[了]。|Wàimiàn xiàyǔ ___.|le/ma/de|Se ha puesto a llover.|le al final de la frase indica una situación nueva.
他还[没]来。|Tā hái ___ lái.|méi/bù/bié|Todavía no ha venido.|hái méi: todavía no (algo que se espera).
我没去[过]上海。|Wǒ méi qù ___ Shànghǎi.|guo/le/zhe|No he estado nunca en Shanghái.|verbo + guo: experiencia. Se niega con méi, y guo se queda.
你喝茶[还是]咖啡？|Nǐ hē chá ___ kāfēi?|háishi/huòzhě/hé|¿Bebes té o café?|háishi es «o» en las preguntas; huòzhě, en las afirmaciones.
我和她[一起]去。|Wǒ hé tā ___ qù.|yìqǐ/yíyàng/yìdiǎnr|Voy con ella.|hé ... yìqǐ: junto con.
门开[着]。|Mén kāi ___.|zhe/guo/ma|La puerta está abierta.|verbo + zhe: un estado que continúa.
我[要]走了。|Wǒ ___ zǒu le.|yào/bǐ/yǒu|Ya me voy.|yào ... le: algo está a punto de pasar.
这个菜[很]好吃。|Zhège cài ___ hǎochī.|hěn/shì/zài|Este plato está rico.|Con un adjetivo no se usa shì, sino hěn.
今天[不]冷。|Jīntiān ___ lěng.|bù/méi/bié|Hoy no hace frío.|Los adjetivos se niegan con bù.
我只[有]十块钱。|Wǒ zhǐ ___ shí kuài qián.|yǒu/shì/zài|Solo tengo diez yuanes.|yǒu: tener.
我[得]走了，太晚了。|Wǒ ___ zǒu le, tài wǎn le.|děi/de/dōu|Tengo que irme, es muy tarde.|děi: tener que. Es el mismo carácter que la partícula de.
他八点[就]来了，很早。|Tā bā diǎn ___ lái le, hěn zǎo.|jiù/cái/hái|Vino ya a las ocho, muy pronto.|jiù: antes de lo esperado. cái: más tarde de lo esperado.
他十点[才]来，太晚了。|Tā shí diǎn ___ lái, tài wǎn le.|cái/jiù/yǐjīng|No vino hasta las diez, demasiado tarde.|cái: más tarde de lo esperado, y sin le.
虽然很贵，[但是]很好。|Suīrán hěn guì, ___ hěn hǎo.|dànshì/suǒyǐ/yīnwèi|Aunque es caro, es muy bueno.|suīrán ... dànshì: aunque... En chino se dicen las dos.
因为下雨，[所以]我没去。|Yīnwèi xiàyǔ, ___ wǒ méi qù.|suǒyǐ/dànshì/háishi|Como llovía, no fui.|yīnwèi ... suǒyǐ: como... por eso...`,
qw:`你叫[什么]名字？|Nǐ jiào ___ míngzi?|shénme/shéi/nǎr|¿Cómo te llamas?|shénme: qué, cuál.
他是[谁]？|Tā shì ___?|shéi/shénme/nǎ|¿Quién es él?|shéi: quién. También se oye shuí.
你去[哪儿]？|Nǐ qù ___?|nǎr/nàr/shéi|¿Adónde vas?|nǎr: dónde. nàr, con 4.º tono, es «allí».
这个[多少]钱？|Zhège ___ qián?|duōshao/jǐ/shénme|¿Cuánto cuesta esto?|duōshao qián: cuánto cuesta.
现在[几]点？|Xiànzài ___ diǎn?|jǐ/duōshao/nǎ|¿Qué hora es?|jǐ: cuántos, para números pequeños. La hora se pregunta con jǐ diǎn.
你[为什么]学中文？|Nǐ ___ xué Zhōngwén?|wèishénme/shéi/nǎr|¿Por qué estudias chino?|wèishénme: por qué.
地铁站[怎么]走？|Dìtiě zhàn ___ zǒu?|zěnme/shénme/jǐ|¿Cómo se va a la estación de metro?|zěnme + verbo: cómo se hace algo.
你[什么时候]回家？|Nǐ ___ huí jiā?|shénme shíhou/shénme/duōshao|¿Cuándo vuelves a casa?|shénme shíhou: cuándo. Va delante del verbo.
你家有[几]口人？|Nǐ jiā yǒu ___ kǒu rén?|jǐ/duōshao qián/shéi|¿Cuántos sois en tu familia?|jǐ + clasificador: cuántos, si se espera un número pequeño.
这件衣服[怎么样]？|Zhè jiàn yīfu ___?|zěnmeyàng/shénme/duōshao|¿Qué tal esta prenda?|zěnmeyàng: qué tal, qué te parece.
你是[哪]国人？|Nǐ shì ___ guó rén?|nǎ/nà/shéi|¿De qué país eres?|nǎ: cuál. nà, con 4.º tono, es «ese».
你[多]大？|Nǐ ___ dà?|duō/jǐ/hěn|¿Cuántos años tienes?|duō dà: qué edad, entre adultos.
[谁]想喝茶？|___ xiǎng hē chá?|Shéi/Nǎr/Shénme|¿Quién quiere té?|La palabra interrogativa va donde iría la respuesta, aquí al principio.
洗手间在[哪儿]？|Xǐshǒujiān zài ___?|nǎr/nàr/shénme|¿Dónde está el baño?|… zài nǎr: dónde está.
要多长[时间]？|Yào duō cháng ___?|shíjiān/shíhou/diǎn|¿Cuánto tiempo hace falta?|duō cháng shíjiān: cuánto tiempo.
今天星期[几]？|Jīntiān xīngqī ___?|jǐ/shénme/duōshao|¿Qué día de la semana es hoy?|Los días van numerados, así que se pregunta con jǐ: xīngqī jǐ.
你要[哪]个？|Nǐ yào ___ ge?|nǎ/nà/shéi|¿Cuál quieres?|nǎ ge: cuál. nà ge, con cuarto tono, es «ese».
你在[做什么]？|Nǐ zài ___?|zuò shénme/zěnme zuò/wèi shénme|¿Qué estás haciendo?|zuò shénme: hacer qué.
这个字[怎么]写？|Zhège zì ___ xiě?|zěnme/shénme/duōshao|¿Cómo se escribe este carácter?|zěnme + verbo: cómo se hace algo.
你的电话号码是[多少]？|Nǐ de diànhuà hàomǎ shì ___?|duōshao/jǐ/shénme shíhou|¿Cuál es tu número de teléfono?|Los números largos se preguntan con duōshao.
从这儿到机场有[多]远？|Cóng zhèr dào jīchǎng yǒu ___ yuǎn?|duō/jǐ/duōshao|¿A qué distancia está el aeropuerto?|duō + adjetivo: cómo de (lejos, alto, grande).
这是[谁]的手机？|Zhè shì ___ de shǒujī?|shéi/shénme/nǎr|¿De quién es este móvil?|shéi de: de quién.
你去[不]去？|Nǐ qù ___ qù?|bu/ma/ne|¿Vas o no vas?|verbo + bu + verbo es otra forma de preguntar, sin ma.
你吃饭了[没有]？|Nǐ chīfàn le ___?|méiyǒu/bù/ne|¿Has comido ya?|... le méiyǒu? pregunta si algo ya ha pasado.
今天几月几[号]？|Jīntiān jǐ yuè jǐ ___?|hào/diǎn/tiān|¿Qué día es hoy?|hào: día del mes. diǎn: hora.
你学汉语学了[多长时间]？|Nǐ xué Hànyǔ xué le ___?|duō cháng shíjiān/shénme shíhou/jǐ diǎn|¿Cuánto tiempo llevas estudiando chino?|duō cháng shíjiān: cuánto tiempo.
我们[怎么]去？坐地铁。|Wǒmen ___ qù? Zuò dìtiě.|zěnme/nǎr/shéi|¿Cómo vamos? En metro.|zěnme + verbo: de qué manera.
你想吃点儿[什么]？|Nǐ xiǎng chī diǎnr ___?|shénme/shéi/nǎr|¿Qué te apetece comer?|diǎnr suaviza la pregunta.`,
prep:`我[从]西班牙来。|Wǒ ___ Xībānyá lái.|cóng/dào/zài|Vengo de España.|cóng ... lái: venir de.
我[在]银行工作。|Wǒ ___ yínháng gōngzuò.|zài/dào/cóng|Trabajo en un banco.|zài + lugar va delante del verbo.
我[给]妈妈打电话。|Wǒ ___ māma dǎ diànhuà.|gěi/duì/cóng|Llamo por teléfono a mi madre.|gěi: a, para (quien recibe algo).
我家[离]公司很近。|Wǒ jiā ___ gōngsī hěn jìn.|lí/cóng/dào|Mi casa está cerca de la empresa.|lí: distancia entre dos lugares.
我[跟]朋友去看电影。|Wǒ ___ péngyou qù kàn diànyǐng.|gēn/gěi/lí|Voy al cine con un amigo.|gēn: con, igual que hé.
到红绿灯[往]右拐。|Dào hónglǜdēng ___ yòu guǎi.|wǎng/lí/gěi|En el semáforo, gira a la derecha.|wǎng: hacia una dirección.
从星期一[到]星期五我上班。|Cóng xīngqīyī ___ xīngqīwǔ wǒ shàngbān.|dào/lí/wǎng|Trabajo de lunes a viernes.|cóng ... dào ...: de... a...
运动[对]身体很好。|Yùndòng ___ shēntǐ hěn hǎo.|duì/gěi/lí|El deporte es bueno para la salud.|duì: para, respecto a.
我[用]手机付钱。|Wǒ ___ shǒujī fù qián.|yòng/bǐ/duì|Pago con el móvil.|yòng: con (un instrumento). Con personas se usa gēn o hé.
我[坐]地铁上班。|Wǒ ___ dìtiě shàngbān.|zuò/yòng/gēn|Voy al trabajo en metro.|zuò + transporte + verbo.
请[把]门关上。|Qǐng ___ mén guānshang.|bǎ/bèi/gěi|Cierra la puerta, por favor.|bǎ pone delante del verbo la cosa a la que le pasa algo.
我的自行车[被]偷了。|Wǒ de zìxíngchē ___ tōu le.|bèi/bǎ/bǐ|Me han robado la bicicleta.|bèi: voz pasiva, muchas veces para cosas malas.
书在桌子[上]。|Shū zài zhuōzi ___.|shang/li/xià|El libro está encima de la mesa.|zài + cosa + shang. La posición va detrás, al revés que en español.
钱在包[里]。|Qián zài bāo ___.|li/shang/wài|El dinero está dentro del bolso.|li: dentro.
[为了]学汉语，我去了北京。|___ xué Hànyǔ, wǒ qù le Běijīng.|Wèile/Yīnwèi/Suǒyǐ|Para aprender chino, me fui a Pekín.|wèile: para (una meta). yīnwèi: porque (una causa).
我住[在]北京。|Wǒ zhù ___ Běijīng.|zài/dào/cóng|Vivo en Pekín.|zhù zài: aquí zài va detrás del verbo.`,
comp:`今天[比]昨天冷。|Jīntiān ___ zuótiān lěng.|bǐ/hé/gèng|Hoy hace más frío que ayer.|A bǐ B + adjetivo, sin hěn.
他[比我高]。|Tā ___.|bǐ wǒ gāo/gāo bǐ wǒ/bǐ wǒ hěn gāo|Es más alto que yo.|El adjetivo va al final y nunca lleva hěn.
这个[更]便宜。|Zhège ___ piányi.|gèng/bǐ/yíyàng|Este es todavía más barato.|gèng: aún más.
她是我[最]好的朋友。|Tā shì wǒ ___ hǎo de péngyou.|zuì/gèng/bǐ|Es mi mejor amiga.|zuì: el más, superlativo.
我跟你[一样]高。|Wǒ gēn nǐ ___ gāo.|yíyàng/yìqǐ/yìdiǎnr|Soy igual de alto que tú.|gēn ... yíyàng: igual que.
我[没有]他高。|Wǒ ___ tā gāo.|méiyǒu/bú shì/yíyàng|No soy tan alto como él.|A méiyǒu B + adjetivo: no tan... como.
他说[得]很快。|Tā shuō ___ hěn kuài.|de/le/guo|Habla muy rápido.|verbo + de + cómo se hace.
我听[懂]了。|Wǒ tīng ___ le.|dǒng/wán/dào|He entendido lo que he oído.|tīngdǒng: entender al escuchar.
我听[不]懂。|Wǒ tīng ___ dǒng.|bu/méi/bié|No lo entiendo (al oírlo).|El bu en medio significa «no poder».
饭做[好]了，来吃吧！|Fàn zuò ___ le, lái chī ba!|hǎo/dǒng/cuò|La comida está lista, ¡a comer!|verbo + hǎo: terminado y listo.
这本书我看[完]了。|Zhè běn shū wǒ kàn ___ le.|wán/cuò/dǒng|Ya he terminado este libro.|verbo + wán: acabar.
对不起，我打[错]了。|Duìbuqǐ, wǒ dǎ ___ le.|cuò/duì/wán|Perdón, me he equivocado de número.|verbo + cuò: hacerlo mal.
你看[见]我的钥匙了吗？|Nǐ kàn ___ wǒ de yàoshi le ma?|jiàn/wán/dǒng|¿Has visto mis llaves?|kànjiàn: ver. kàn solo es «mirar».
我找[到]了！|Wǒ zhǎo ___ le!|dào/wán/cuò|¡Lo he encontrado!|zhǎo: buscar. zhǎodào: encontrar.
今天比昨天冷[一点儿]。|Jīntiān bǐ zuótiān lěng ___.|yìdiǎnr/hěn/yǒudiǎnr|Hoy hace un poco más de frío que ayer.|En las comparaciones, yìdiǎnr va detrás del adjetivo.
这件衣服[有点儿]贵。|Zhè jiàn yīfu ___ guì.|yǒudiǎnr/yìdiǎnr/yíxià|Esta prenda es un poco cara.|yǒudiǎnr va delante del adjetivo, a menudo como queja.`,
ord:`[我明天去北京]。|___.|Wǒ míngtiān qù Běijīng/Wǒ qù Běijīng míngtiān/Qù wǒ míngtiān Běijīng|Mañana voy a Pekín.|El tiempo va antes del verbo.
[我在家吃饭]。|___.|Wǒ zài jiā chīfàn/Wǒ chīfàn zài jiā/Zài jiā chīfàn wǒ|Como en casa.|Primero dónde y después qué se hace.
[他每天七点起床]。|___.|Tā měitiān qī diǎn qǐchuáng/Tā qǐchuáng měitiān qī diǎn/Tā qī diǎn qǐchuáng měitiān|Se levanta todos los días a las siete.|El tiempo va de lo grande a lo pequeño y antes del verbo.
[这是我妈妈的车]。|___.|Zhè shì wǒ māma de chē/Zhè shì chē de wǒ māma/Zhè shì de chē wǒ māma|Este es el coche de mi madre.|Primero el dueño, luego de y luego la cosa. Al revés que en español.
[红色的包很贵]。|___.|Hóngsè de bāo hěn guì/Bāo hóngsè de hěn guì/Hěn guì bāo de hóngsè|El bolso rojo es caro.|La descripción va siempre delante del nombre.
[我也喜欢茶]。|___.|Wǒ yě xǐhuan chá/Yě wǒ xǐhuan chá/Wǒ xǐhuan chá yě|A mí también me gusta el té.|yě va después de la persona y antes del verbo.
[我们都是学生]。|___.|Wǒmen dōu shì xuésheng/Dōu wǒmen shì xuésheng/Wǒmen shì dōu xuésheng|Todos somos estudiantes.|dōu va después de las personas y antes del verbo.
[我和朋友一起看电影]。|___.|Wǒ hé péngyou yìqǐ kàn diànyǐng/Wǒ kàn diànyǐng hé péngyou yìqǐ/Wǒ yìqǐ kàn diànyǐng hé péngyou|Veo una película con un amigo.|Con quién va antes del verbo.
[你想喝什么]？|___?|Nǐ xiǎng hē shénme/Shénme nǐ xiǎng hē/Shénme xiǎng hē nǐ|¿Qué quieres beber?|La palabra interrogativa se queda en el lugar de la respuesta.
[你住在哪儿]？|___?|Nǐ zhù zài nǎr/Nǎr nǐ zhù zài/Zài nǎr zhù nǐ|¿Dónde vives?|nǎr ocupa el lugar de la respuesta, sin moverse al principio.
[我坐火车去上海]。|___.|Wǒ zuò huǒchē qù Shànghǎi/Wǒ qù Shànghǎi zuò huǒchē/Zuò huǒchē wǒ Shànghǎi qù|Voy a Shanghái en tren.|El medio de transporte va antes de qù.
[她汉语说得很好]。|___.|Tā Hànyǔ shuō de hěn hǎo/Tā shuō de Hànyǔ hěn hǎo de/Tā hěn hǎo shuō Hànyǔ de|Habla muy bien chino.|Idioma, verbo, de y cómo.
[我学了两年汉语]。|___.|Wǒ xué le liǎng nián Hànyǔ/Wǒ liǎng nián xué le Hànyǔ/Liǎng nián Hànyǔ wǒ xué le|He estudiado chino dos años.|La duración va después del verbo. El momento, antes.
[二零二六年十二月三号]。|___.|Èr líng èr liù nián shí'èr yuè sān hào/Sān hào shí'èr yuè èr líng èr liù nián/Shí'èr yuè sān hào èr líng èr liù nián|3 de diciembre de 2026.|La fecha va de lo grande a lo pequeño: año, mes y día.
[我不能吃花生]。|___.|Wǒ bù néng chī huāshēng/Wǒ néng bù chī huāshēng/Bù wǒ néng chī huāshēng|No puedo comer cacahuetes.|bù va justo delante de néng.
[请给我一杯水]。|___.|Qǐng gěi wǒ yì bēi shuǐ/Qǐng gěi yì bēi shuǐ wǒ/Qǐng wǒ gěi yì bēi shuǐ|Deme un vaso de agua, por favor.|gěi + persona + cosa.`,
mod:`我[会]游泳。|Wǒ ___ yóuyǒng.|huì/kěyǐ/děi|Sé nadar.|huì: saber hacer algo que se ha aprendido.
我今天不[能]来。|Wǒ jīntiān bù ___ lái.|néng/huì/xiǎng|Hoy no puedo venir.|néng: poder, según las circunstancias.
这儿[可以]坐吗？|Zhèr ___ zuò ma?|kěyǐ/huì/yào|¿Se puede uno sentar aquí?|kěyǐ: tener permiso.
我[得]走了。|Wǒ ___ zǒu le.|děi/huì/kěyǐ|Me tengo que ir.|děi: tener que, muy usado al hablar.
你[应该]多休息。|Nǐ ___ duō xiūxi.|yīnggāi/huì/xiǎng|Deberías descansar más.|yīnggāi: deber, para dar consejos.
明天[会]下雨。|Míngtiān ___ xià yǔ.|huì/kěyǐ/děi|Mañana lloverá.|huì también expresa que algo ocurrirá.
我[想]去中国。|Wǒ ___ qù Zhōngguó.|xiǎng/huì/kěyǐ|Me gustaría ir a China.|xiǎng: tener ganas, un deseo suave.
我[要]一杯茶。|Wǒ ___ yì bēi chá.|yào/kěyǐ/huì|Quiero un té.|yào + sustantivo: querer, pedir algo.
你不[用]谢。|Nǐ bú ___ xiè.|yòng/huì/kěyǐ|No hace falta que me des las gracias.|bú yòng: no hace falta. Es la negación habitual de děi.
这儿不[可以]抽烟。|Zhèr bù ___ chōuyān.|kěyǐ/xiǎng/yòng|Aquí no se puede fumar.|bù kěyǐ: no está permitido.
你[能]帮我吗？|Nǐ ___ bāng wǒ ma?|néng/huì/děi|¿Puedes ayudarme?|néng … ma: para pedir un favor.
他[敢]一个人去。|Tā ___ yí ge rén qù.|gǎn/děi/kěyǐ|Se atreve a ir solo.|gǎn: atreverse.
他很[会]做饭。|Tā hěn ___ zuò fàn.|huì/kěyǐ/děi|Cocina muy bien.|hěn huì: hacer algo muy bien.
我们[必须]准时到。|Wǒmen ___ zhǔnshí dào.|bìxū/huì/xiǎng|Tenemos que llegar puntuales sin falta.|bìxū: es obligatorio, más fuerte que děi.
他[愿意]帮你。|Tā ___ bāng nǐ.|yuànyì/děi/kěyǐ|Está dispuesto a ayudarte.|yuànyì: estar dispuesto.
你[要]小心！|Nǐ ___ xiǎoxīn!|yào/xiǎng/huì|¡Ten cuidado!|yào: también para advertir a alguien.
我不[想]吃了。|Wǒ bù ___ chī le.|xiǎng/děi/kěyǐ|Ya no quiero comer más.|bù xiǎng: no tener ganas.
他不[会]来了。|Tā bú ___ lái le.|huì/xiǎng/yòng|Ya no vendrá.|bú huì: no va a ocurrir.`,
con:`[因为]下雨，所以我没去。|___ xià yǔ, suǒyǐ wǒ méi qù.|Yīnwèi/Suīrán/Rúguǒ|Como llovía, no fui.|yīnwèi …, suǒyǐ …: porque …, por eso …
虽然很累，[但是]很开心。|Suīrán hěn lèi, ___ hěn kāixīn.|dànshì/suǒyǐ/yīnwèi|Aunque estoy cansado, estoy contento.|En chino se dicen las dos partes: suīrán …, dànshì …
[如果]有时间，我就来。|___ yǒu shíjiān, wǒ jiù lái.|Rúguǒ/Suīrán/Yīnwèi|Si tengo tiempo, vengo.|rúguǒ …, jiù …: si …, entonces …
他[不但]会说英语，还会说中文。|Tā ___ huì shuō Yīngyǔ, hái huì shuō Zhōngwén.|búdàn/suīrán/rúguǒ|No solo habla inglés, también chino.|búdàn …, hái …: no solo …, también …
我[先]吃饭，再工作。|Wǒ ___ chī fàn, zài gōngzuò.|xiān/hái/yě|Primero como y luego trabajo.|xiān …, zài …: primero …, luego …
他[一]回家就睡觉。|Tā ___ huí jiā jiù shuìjiào.|yì/yě/hái|En cuanto llega a casa, se duerme.|yī …, jiù …: en cuanto … Aquí yī se dice yì.
[只要]努力，就能学好。|___ nǔlì, jiù néng xué hǎo.|Zhǐyào/Suīrán/Dànshì|Con tal de esforzarte, puedes aprenderlo bien.|zhǐyào …, jiù …: basta con …
[只有]多练习，才能说好。|___ duō liànxí, cái néng shuō hǎo.|Zhǐyǒu/Suīrán/Suǒyǐ|Solo practicando mucho se llega a hablar bien.|zhǐyǒu …, cái …: solo si …
[除了]茶，我还喝咖啡。|___ chá, wǒ hái hē kāfēi.|Chúle/Yīnwèi/Rúguǒ|Además de té, también bebo café.|chúle …, hái …: además de …
我去[或者]你来，都可以。|Wǒ qù ___ nǐ lái, dōu kěyǐ.|huòzhě/háishi/dànshì|Voy yo o vienes tú, da igual.|huòzhě: «o» en afirmaciones. En preguntas, háishi.
[为了]健康，他每天跑步。|___ jiànkāng, tā měi tiān pǎobù.|Wèile/Yīnwèi/Suīrán|Corre todos los días para estar sano.|wèile: para, el objetivo.
他一边吃饭一[边]看电视。|Tā yìbiān chī fàn yì___ kàn diànshì.|biān/qǐ/zhí|Come mientras ve la tele.|yìbiān …, yìbiān …: dos cosas a la vez.
这个手机又便宜[又]好用。|Zhège shǒujī yòu piányi ___ hǎoyòng.|yòu/hé/zài|Este móvil es barato y además va bien.|yòu … yòu …: une dos cualidades.
天气[越来越]冷。|Tiānqì ___ lěng.|yuèláiyuè/yìdiǎnr/bǐjiào|Hace cada vez más frío.|yuèláiyuè + adjetivo: cada vez más.
[即使]下雨，我也去。|___ xià yǔ, wǒ yě qù.|Jíshǐ/Yīnwèi/Suǒyǐ|Iré aunque llueva.|jíshǐ …, yě …: aunque, incluso si.
他病了，[所以]没来上班。|Tā bìng le, ___ méi lái shàngbān.|suǒyǐ/dànshì/rúguǒ|Está enfermo, por eso no ha venido a trabajar.|suǒyǐ: por eso.
快点儿，[不然]会迟到。|Kuài diǎnr, ___ huì chídào.|bùrán/suǒyǐ/suīrán|Date prisa, si no llegaremos tarde.|bùrán: si no, de lo contrario.
吃完饭[以后]，我们去散步。|Chī wán fàn ___, wǒmen qù sànbù.|yǐhòu/yǐqián/de shíhou|Después de comer vamos a pasear.|yǐhòu va detrás de la acción, no delante.
睡觉[以前]别看手机。|Shuìjiào ___ bié kàn shǒujī.|yǐqián/yǐhòu/ránhòu|No mires el móvil antes de dormir.|yǐqián va detrás de la acción.`
};
/* Números 0-99.999: hanzi y pinyin. 一 y 不 con el tono que se pronuncia, como en el resto de la app. */
window.NUM=(()=>{const D=[["零","líng"],["一","yī"],["二","èr"],["三","sān"],["四","sì"],["五","wǔ"],["六","liù"],["七","qī"],["八","bā"],["九","jiǔ"]];
 const U=[[1000,"千","qiān"],[100,"百","bǎi"],[10,"十","shí"]];
 const small=(n,first)=>{const out=[];let gap=false,any=false;for(const [v,h,p] of U){const d=Math.floor(n/v);n%=v;if(d){if(gap&&any)out.push(D[0]);gap=false;
   if(v===10&&d===1&&first&&!any)out.push([h,p]);
   else out.push([v===1000&&d===2?"两":D[d][0],d===1?(v===10?"yī":"yì"):v===1000&&d===2?"liǎng":D[d][1]],[h,p]);any=true}else if(any)gap=true}
   if(n){if(gap&&any)out.push(D[0]);out.push(D[n])}return out};
 return n=>{let o=[];if(n===0)o=[D[0]];else{const w=Math.floor(n/10000),r=n%10000;
   if(w){o=w===2?[["两","liǎng"]]:small(w,true);if(w===1)o=[["一","yí"]];o=o.concat([["万","wàn"]]);if(r){if(r<1000)o.push(D[0]);o=o.concat(small(r,false))}}else o=small(r,true)}
   return {hz:o.map(x=>x[0]).join(""),py:o.map(x=>x[1]).join(" ")}}})();
