import type { Lang } from "./types";

/**
 * Driver articles, English and Spanish.
 *
 * DRAFTS: written by Charity Loves AI from 49 CFR Part 40 (Subpart O and § 40.67) and FMCSA
 * Clearinghouse guidance, checked Dec 6, 2026. Each article needs Mabel's approval before launch.
 * Set `approved: true` on an article once Mabel signs off. With review mode off, unapproved
 * articles are left out of the site entirely.
 *
 * Markers: [[text]] = orange "confirm" tag (review mode only), **text** = bold.
 * A body item that is an array renders as a bullet list.
 */

export type ArticleCopy = {
  slug: string;
  tag: string;
  title: string;
  description: string;
  intro: string;
  sections: { h: string; body: (string | string[])[] }[];
  faq: { q: string; a: string }[];
};

export type Article = {
  id: string;
  approved: boolean;
  updated: string; // ISO date
  en: ArticleCopy;
  es: ArticleCopy;
};

export const articleUi: Record<Lang, {
  indexTitle: string; indexDescription: string; eyebrow: string; h1: string; lede: string;
  home: string; articles: string; updated: string; read: string;
  draft: string; ctaTitle: string; ctaText: string; cta: string; call: string;
  faqTitle: string; related: string; disclaimer: string;
}> = {
  en: {
    indexTitle: "Driver Articles: DOT SAP & Return-to-Duty Answers | SAP Services Today",
    indexDescription: "Plain answers about the DOT SAP process, Clearinghouse prohibited status, costs, online evaluations, employer duties and follow-up testing.",
    eyebrow: "Driver resources",
    h1: "Straight answers for drivers",
    lede: "Plain answers to the questions drivers and employers ask after a DOT drug or alcohol violation.",
    home: "Home", articles: "Articles", updated: "Updated", read: "Read the article",
    draft: "DRAFT for Mabel's approval. Not published until approved.",
    ctaTitle: "Ready to start your return to duty?",
    ctaText: "Book your SAP evaluation with Mabel Seisay, LMFT, DOT-qualified Substance Abuse Professional in Riverside, CA.",
    cta: "Request an Appointment", call: "Or call",
    faqTitle: "Quick answers", related: "More answers for drivers",
    disclaimer: "General information about the DOT return-to-duty process under 49 CFR Part 40. Not legal advice. Your SAP and your employer's DER can answer questions about your specific case.",
  },
  es: {
    indexTitle: "Artículos para choferes: proceso SAP del DOT | SAP Services Today",
    indexDescription: "Respuestas claras sobre el proceso SAP del DOT, el estatus prohibido del Clearinghouse, costos, evaluaciones en línea, deberes del empleador y pruebas de seguimiento.",
    eyebrow: "Recursos para choferes",
    h1: "Respuestas claras para choferes",
    lede: "Respuestas sencillas a lo que preguntan los choferes y empleadores después de una violación de drogas o alcohol del DOT.",
    home: "Inicio", articles: "Artículos", updated: "Actualizado", read: "Leer el artículo",
    draft: "BORRADOR para aprobación de Mabel. No se publica hasta que se apruebe.",
    ctaTitle: "¿Listo para volver al trabajo?",
    ctaText: "Haga su cita para la evaluación SAP con Mabel Seisay, LMFT, Substance Abuse Professional calificada por el DOT en Riverside, CA. Las evaluaciones son en inglés.",
    cta: "Solicitar una cita", call: "O llame al",
    faqTitle: "Respuestas rápidas", related: "Más respuestas para choferes",
    disclaimer: "Información general sobre el proceso de regreso al trabajo del DOT (49 CFR Parte 40). No es consejo legal. Su SAP y el DER de su empleador pueden contestar preguntas sobre su caso.",
  },
};

export const articles: Article[] = [
  {
    id: "failed-test",
    approved: false,
    updated: "2026-12-06",
    en: {
      slug: "failed-dot-drug-test-what-next",
      tag: "Return to duty",
      title: "What happens after a failed DOT drug test",
      description: "Failed or refused a DOT drug or alcohol test? Here are the exact return-to-duty steps, in order, and who handles each one, from removal to your first day back.",
      intro: "If you just failed or refused a DOT drug or alcohol test, take a breath. You are not the first person this has happened to, and it does not have to be the end of your career. One hard day does not define you. Federal rules (49 CFR Part 40, Subpart O) lay out a clear path back to work, the same for truck drivers, transit operators, pilots, railroad and pipeline workers. We will walk you through every step, in order, so you always know what comes next.",
      sections: [
        { h: "Step 1: You are removed from safety-sensitive work", body: [
          "Your employer must take you off safety-sensitive duties as soon as the violation is confirmed. For a CDL driver, that means no driving a commercial vehicle for any DOT-regulated employer until the process is finished.",
          "Your employer must also give you a list of Substance Abuse Professionals (SAPs) near you, with names, addresses and phone numbers. They cannot charge you for that list.",
        ] },
        { h: "Step 2: Choose a DOT-qualified SAP", body: [
          "Only a DOT-qualified SAP can do this evaluation. A regular counselor's assessment will not count. You can use a SAP from your employer's list or find one yourself.",
          "If you drive a CDL, you also designate your SAP in the FMCSA Drug & Alcohol Clearinghouse so they can report your progress.",
          "Choose carefully: the rules do not let you shop for a second opinion. Once a SAP evaluates you, an evaluation from a different SAP cannot be used to change the result.",
        ] },
        { h: "Step 3: The initial SAP evaluation", body: [
          "This is a face-to-face clinical assessment, either in person or by live video when your SAP decides that is appropriate. Your SAP looks at your history and the violation, then recommends education, treatment, or both.",
          "Your SAP treats a verified positive test as final. The evaluation is about what you need to return safely, not about re-arguing the test.",
          "Your SAP sends a written report straight to your employer's Designated Employer Representative (DER).",
        ] },
        { h: "Step 4: Complete the education or treatment", body: [
          "Do exactly what your SAP recommended. No one, including your employer, can change the recommendation except your SAP.",
          "Keep your SAP in the loop. The sooner the program confirms you finished, the sooner you can move to the next step.",
        ] },
        { h: "Step 5: The follow-up evaluation", body: [
          "Your SAP meets with you again and checks with your program. If you complied, your SAP sends a report to the DER saying you are eligible for a return-to-duty test, along with your follow-up testing plan.",
        ] },
        { h: "Step 6: The return-to-duty test", body: [
          "Your employer orders the test. A return-to-duty drug test is collected under direct observation. You need a negative drug result and/or an alcohol result below 0.02 before you can go back to safety-sensitive work.",
          "For CDL drivers, the negative result is reported to the Clearinghouse and your status changes from \"prohibited\" to \"not prohibited.\"",
        ] },
        { h: "Step 7: Follow-up testing after you return", body: [
          "You will have at least six unannounced follow-up tests in your first 12 months back. Your SAP can require more, and can keep follow-up testing going for up to five years. See our follow-up testing article for details.",
        ] },
        { h: "Who handles what", body: [
          [
            "**You:** choose a SAP, attend both evaluations, finish the program.",
            "**Your SAP:** evaluates you, recommends the program, confirms you finished, writes the follow-up testing plan.",
            "**Your employer (DER):** removes you from duty, orders the return-to-duty and follow-up tests, reports results to the Clearinghouse.",
          ],
          "Your employer does not have to rehire you even after you pass. Your SAP reports can go to a new DOT employer, who then orders your return-to-duty test.",
        ] },
        { h: "You do not have to do this alone", body: [
          "We know this is stressful, and that every day off the road is a day without a paycheck. Our job is to make the path back as clear and quick as the rules allow, and to treat you with respect the whole way. No lectures, no judgment.",
          "You take the first step by reaching out. We will meet you halfway: we will explain everything in plain language, get your evaluation scheduled quickly, and keep your paperwork moving so you can get back to your family and your work.",
        ] },
      ],
      faq: [
        { q: "Can I go back to work while I'm in treatment?", a: "Not in a safety-sensitive job. You stay off safety-sensitive duties until you pass the return-to-duty test." },
        { q: "Does my employer have to pay for the SAP?", a: "No. DOT rules leave payment to you and your employer. A union contract or health plan may cover some costs." },
        { q: "Do I have to go back to the same employer?", a: "No. Your SAP reports can go to a new DOT-regulated employer, who then orders your return-to-duty test." },
      ],
    },
    es: {
      slug: "no-pase-prueba-de-drogas-dot",
      tag: "Volver al trabajo",
      title: "Qué pasa después de no pasar una prueba de drogas del DOT",
      description: "¿No pasó o se negó a una prueba de drogas o alcohol del DOT? Estos son los pasos para volver al trabajo, en orden, y quién se encarga de cada uno.",
      intro: "Si usted acaba de no pasar o se negó a una prueba de drogas o alcohol del DOT, respire hondo. No es la primera persona a quien le pasa, y esto no tiene que ser el fin de su carrera. Un mal día no le define. Las reglas federales (49 CFR Parte 40) marcan un camino claro para volver al trabajo. Es el mismo para choferes de camión, de autobús, pilotos, trabajadores de tren y de tuberías. Le explicamos cada paso, en orden, para que siempre sepa qué sigue.",
      sections: [
        { h: "Paso 1: Le retiran del trabajo de seguridad", body: [
          "Su empleador tiene que sacarle de su trabajo de seguridad en cuanto se confirma la violación. Si usted tiene CDL, no puede manejar un vehículo comercial para ningún empleador del DOT hasta terminar el proceso.",
          "Su empleador también tiene que darle una lista de SAP (profesionales en abuso de sustancias) cerca de usted, con nombre, dirección y teléfono. No le pueden cobrar por esa lista.",
        ] },
        { h: "Paso 2: Escoja un SAP calificado por el DOT", body: [
          "Solo un SAP calificado por el DOT puede hacer esta evaluación. La evaluación de un consejero normal no cuenta. Puede usar un SAP de la lista de su empleador o buscar uno usted mismo.",
          "Si tiene CDL, también debe nombrar a su SAP en el FMCSA Drug & Alcohol Clearinghouse para que pueda reportar su avance.",
          "Escoja con cuidado: las reglas no le permiten buscar una segunda opinión. Una vez que un SAP le evalúa, la evaluación de otro SAP no se puede usar para cambiar el resultado.",
        ] },
        { h: "Paso 3: La primera evaluación SAP", body: [
          "Es una evaluación clínica cara a cara, en persona o por video en vivo cuando su SAP decide que se puede. Su SAP revisa su historia y la violación. Luego le recomienda educación, tratamiento o los dos.",
          "Su SAP toma la prueba positiva como final. La evaluación es sobre lo que usted necesita para volver con seguridad, no para discutir la prueba.",
          "Su SAP manda un reporte por escrito directo al DER (representante designado del empleador).",
        ] },
        { h: "Paso 4: Termine la educación o el tratamiento", body: [
          "Haga exactamente lo que su SAP recomendó. Nadie, ni su empleador, puede cambiar la recomendación. Solo su SAP puede.",
          "Mantenga a su SAP informado. Entre más pronto el programa confirme que usted terminó, más pronto pasa al siguiente paso.",
        ] },
        { h: "Paso 5: La evaluación de seguimiento", body: [
          "Su SAP se reúne con usted otra vez y habla con su programa. Si usted cumplió, su SAP manda un reporte al DER que dice que ya puede hacer la prueba de regreso al trabajo. También manda su plan de pruebas de seguimiento.",
        ] },
        { h: "Paso 6: La prueba de regreso al trabajo", body: [
          "Su empleador pide la prueba. La prueba de drogas de regreso se toma con observación directa. Necesita un resultado negativo de drogas y/o un resultado de alcohol menor de 0.02 para volver a su trabajo de seguridad.",
          "Si tiene CDL, el resultado negativo se reporta al Clearinghouse. Su estatus cambia de \"prohibido\" a \"no prohibido\".",
        ] },
        { h: "Paso 7: Pruebas de seguimiento después de regresar", body: [
          "Tendrá por lo menos seis pruebas sin aviso en sus primeros 12 meses de regreso. Su SAP puede pedir más y puede mantener las pruebas hasta por cinco años. Vea nuestro artículo sobre pruebas de seguimiento.",
        ] },
        { h: "Quién hace qué", body: [
          [
            "**Usted:** escoge un SAP, va a las dos evaluaciones y termina el programa.",
            "**Su SAP:** le evalúa, recomienda el programa, confirma que terminó y escribe el plan de pruebas de seguimiento.",
            "**Su empleador (DER):** le retira del trabajo, pide las pruebas de regreso y de seguimiento, y reporta los resultados al Clearinghouse.",
          ],
          "Su empleador no tiene que volver a contratarle, aunque pase la prueba. Los reportes de su SAP pueden ir a un nuevo empleador del DOT, que luego pide su prueba de regreso.",
        ] },
        { h: "No tiene que hacerlo solo", body: [
          "Sabemos que esto es estresante y que cada día sin trabajar es un día sin sueldo. Nuestro trabajo es hacer el camino de regreso lo más claro y rápido que permiten las reglas, y tratarle con respeto en todo momento. Sin sermones y sin juzgarle.",
          "Usted da el primer paso al llamarnos. Nosotros le encontramos a medio camino: le explicamos todo en palabras sencillas, le damos cita pronto y movemos sus papeles para que pueda volver con su familia y a su trabajo.",
        ] },
      ],
      faq: [
        { q: "¿Puedo trabajar mientras estoy en tratamiento?", a: "No en un trabajo de seguridad. No puede hacer trabajo de seguridad hasta pasar la prueba de regreso." },
        { q: "¿Mi empleador tiene que pagar el SAP?", a: "No. Las reglas del DOT dejan el pago entre usted y su empleador. Un contrato de sindicato o su seguro médico pueden cubrir algunos costos." },
        { q: "¿Tengo que volver con el mismo empleador?", a: "No. Los reportes de su SAP pueden ir a un nuevo empleador del DOT, que luego pide su prueba de regreso." },
      ],
    },
  },

  {
    id: "prohibited-status",
    approved: false,
    updated: "2026-12-06",
    en: {
      slug: "clearinghouse-prohibited-status",
      tag: "Clearinghouse",
      title: "How to get out of prohibited status",
      description: "What \"prohibited\" means in the FMCSA Clearinghouse, how it affects your CDL in California, and the only legal way to get back to \"not prohibited.\"",
      intro: "Seeing the word \"prohibited\" next to your name can feel like a door slamming shut. It is not. It is a status, and statuses change. Right now it means you cannot drive a commercial vehicle for any employer, and since November 18, 2024, it can also cost you your CDL privileges with the state. But there is a clear way out. It is the same path every driver in your shoes takes, and we can help you take it too.",
      sections: [
        { h: "What \"prohibited\" means", body: [
          "A drug or alcohol program violation, like a positive test, a refusal, or an employer's actual knowledge of use, puts you in \"prohibited\" status. You cannot perform any safety-sensitive work, including driving a CMV, until your status changes to \"not prohibited.\"",
        ] },
        { h: "How it affects your CDL", body: [
          "Under FMCSA's second Clearinghouse rule, state licensing agencies, including the California DMV, must remove commercial driving privileges from drivers in prohibited status. That means a CDL or CLP downgrade until you finish return to duty. Once your status is \"not prohibited,\" the state must restore those privileges as quickly as possible.",
        ] },
        { h: "The only way back: the return-to-duty process", body: [
          "Waiting it out does not work. The violation stays on your record for five years, or until you finish the return-to-duty process and all follow-up testing, whichever is later. Here are the steps:",
          [
            "**Designate a SAP in the Clearinghouse.** Log in at clearinghouse.fmcsa.dot.gov and name your Substance Abuse Professional. Your SAP accepts the request.",
            "**Complete your initial SAP evaluation.** Your SAP reports the date of your assessment to the Clearinghouse by the end of the next business day.",
            "**Finish the education or treatment** your SAP recommends.",
            "**Complete your follow-up evaluation.** When your SAP finds you complied, they report the date you became eligible for a return-to-duty test.",
            "**Take the return-to-duty test.** Your employer, or a C/TPA, reports the negative result. Your status then changes to \"not prohibited.\"",
          ],
        ] },
        { h: "No employer right now? You can still finish", body: [
          "You do not need a current job to clear your status. A driver with no current or future employer can register in the Clearinghouse as an owner-operator and designate a consortium/third-party administrator (C/TPA) to handle the return-to-duty test and report the result.",
          "Your follow-up testing plan still applies when you go back to a DOT job. Your new employer runs it.",
        ] },
        { h: "Mistakes that slow drivers down", body: [
          [
            "Not designating the SAP in the Clearinghouse, so your SAP cannot report your progress.",
            "Seeing a counselor who is not a DOT-qualified SAP. That evaluation will not count.",
            "Looking for a second SAP to get a lighter recommendation. The rules do not allow it.",
            "Waiting on paperwork. Keep your SAP's contact and your DER's contact handy and answer calls quickly.",
          ],
        ] },
        { h: "Your status can change. Let's start today.", body: [
          "Every driver who is \"not prohibited\" today started exactly where you are. The steps are clear, and you will not be guessing at any of them, because we will be with you for each one.",
          "Reach out when you are ready. We will help you designate us in the Clearinghouse, schedule your evaluation quickly and report each step on time, so your status, and your CDL, get back where they belong.",
        ] },
      ],
      faq: [
        { q: "How long does prohibited status last?", a: "Until you complete the return-to-duty process. The violation itself stays in the Clearinghouse for five years, or until you finish return to duty and follow-up testing, whichever is later." },
        { q: "Can the DMV clear my prohibited status?", a: "No. Only completing the return-to-duty process changes your Clearinghouse status. The DMV restores your CDL privileges after FMCSA tells it you are \"not prohibited.\"" },
        { q: "Do I need an employer to get back to \"not prohibited\"?", a: "No. You can register as an owner-operator and designate a C/TPA to run and report your return-to-duty test." },
      ],
    },
    es: {
      slug: "estatus-prohibido-clearinghouse",
      tag: "Clearinghouse",
      title: "Cómo salir del estatus \"prohibido\"",
      description: "Qué significa \"prohibido\" en el Clearinghouse de la FMCSA, cómo afecta su CDL en California y la única forma legal de volver a \"no prohibido\".",
      intro: "Ver la palabra \"prohibido\" junto a su nombre puede sentirse como una puerta cerrada. No lo es. Es un estatus, y los estatus cambian. Ahora mismo quiere decir que no puede manejar un vehículo comercial para ningún empleador, y desde el 18 de noviembre de 2024 también puede perder su CDL con el estado. Pero hay una salida clara. Es el mismo camino que toma todo chofer en su situación, y le podemos ayudar a tomarlo también.",
      sections: [
        { h: "Qué significa \"prohibido\"", body: [
          "Una violación del programa de drogas o alcohol le pone en estatus \"prohibido\". Por ejemplo: una prueba positiva, negarse a la prueba, o que su empleador sepa que usted usó. No puede hacer trabajo de seguridad, ni manejar un vehículo comercial, hasta que su estatus cambie a \"no prohibido\".",
        ] },
        { h: "Cómo afecta su CDL", body: [
          "Bajo la segunda regla del Clearinghouse de la FMCSA, las oficinas de licencias del estado, como el DMV de California, tienen que quitar los privilegios de manejo comercial a los choferes en estatus prohibido. Su CDL o CLP baja de categoría hasta que termine el proceso. Cuando su estatus es \"no prohibido\", el estado tiene que devolverle esos privilegios lo más pronto posible.",
        ] },
        { h: "La única salida: el proceso de regreso al trabajo", body: [
          "Esperar no sirve. La violación queda en su récord por cinco años, o hasta que termine el proceso de regreso y todas las pruebas de seguimiento, lo que pase después. Estos son los pasos:",
          [
            "**Nombre a un SAP en el Clearinghouse.** Entre a clearinghouse.fmcsa.dot.gov y escriba el nombre de su SAP. Su SAP acepta la solicitud.",
            "**Haga su primera evaluación SAP.** Su SAP reporta la fecha al Clearinghouse a más tardar el siguiente día hábil.",
            "**Termine la educación o el tratamiento** que su SAP recomienda.",
            "**Haga su evaluación de seguimiento.** Cuando su SAP confirma que cumplió, reporta la fecha en que puede hacer la prueba de regreso.",
            "**Haga la prueba de regreso al trabajo.** Su empleador, o un C/TPA, reporta el resultado negativo. Su estatus cambia a \"no prohibido\".",
          ],
        ] },
        { h: "¿No tiene empleador ahora? Igual puede terminar", body: [
          "No necesita tener trabajo para limpiar su estatus. Un chofer sin empleador puede registrarse en el Clearinghouse como dueño-operador y nombrar a un C/TPA (administrador externo) para que haga la prueba de regreso y reporte el resultado.",
          "Su plan de pruebas de seguimiento sigue vigente cuando vuelva a un trabajo del DOT. Su nuevo empleador lo maneja.",
        ] },
        { h: "Errores que atrasan a los choferes", body: [
          [
            "No nombrar al SAP en el Clearinghouse. Así su SAP no puede reportar su avance.",
            "Ir con un consejero que no es SAP calificado por el DOT. Esa evaluación no cuenta.",
            "Buscar a otro SAP para una recomendación más ligera. Las reglas no lo permiten.",
            "Atrasarse con los papeles. Tenga a mano el contacto de su SAP y de su DER, y conteste las llamadas rápido.",
          ],
        ] },
        { h: "Su estatus puede cambiar. Empecemos hoy.", body: [
          "Cada chofer que hoy está \"no prohibido\" empezó justo donde usted está. Los pasos son claros, y no tendrá que adivinar ninguno porque vamos a estar con usted en cada uno.",
          "Llámenos cuando esté listo. Le ayudamos a nombrarnos en el Clearinghouse, le damos cita pronto y reportamos cada paso a tiempo, para que su estatus y su CDL vuelvan a donde deben estar.",
        ] },
      ],
      faq: [
        { q: "¿Cuánto dura el estatus prohibido?", a: "Hasta que termine el proceso de regreso al trabajo. La violación queda en el Clearinghouse por cinco años, o hasta que termine el proceso y las pruebas de seguimiento, lo que pase después." },
        { q: "¿El DMV puede quitar mi estatus prohibido?", a: "No. Solo terminar el proceso de regreso cambia su estatus. El DMV le devuelve su CDL cuando la FMCSA le avisa que usted está \"no prohibido\"." },
        { q: "¿Necesito un empleador para volver a \"no prohibido\"?", a: "No. Puede registrarse como dueño-operador y nombrar a un C/TPA para hacer y reportar su prueba de regreso." },
      ],
    },
  },

  {
    id: "cost",
    approved: false,
    updated: "2026-12-06",
    en: {
      slug: "sap-program-cost-california",
      tag: "Costs",
      title: "How much does a SAP program cost in California?",
      description: "Every cost in the DOT return-to-duty process, which ones are fixed, which ones vary, and who pays. Our complete SAP program is a flat $550.",
      intro: "When you are already off the road and worried about bills, the last thing you need is a surprise charge. We get it. The return-to-duty process has a few separate costs. Some are fixed and some depend on what your SAP recommends. Here is all of it, laid out plainly, so you can plan ahead and money does not become the thing that keeps you from getting back to work.",
      sections: [
        { h: "The SAP fee", body: [
          "Our complete SAP program at All Minds Clear Family Therapy, Inc. is a **flat $550**. It includes:",
          [
            "Your initial SAP evaluation, in person or by live video",
            "Your individualized education or treatment recommendation",
            "Your follow-up evaluation",
            "All reports to your employer's DER",
            "Clearinghouse updates for CDL drivers",
            "Your follow-up testing plan",
          ],
          "SAP fees vary from provider to provider. When you compare, ask whether the follow-up evaluation and reports are included or billed separately.",
        ] },
        { h: "Costs that depend on your case", body: [
          "**Education or treatment.** This is set by the program you attend, not by your SAP. A short education course usually costs much less than an outpatient or residential treatment program. Your SAP recommends what your case needs, and the program sets the price.",
          "**The return-to-duty test.** Your employer orders it, and it is collected under direct observation.",
          "**Follow-up tests.** At least six in your first year back, and possibly more over up to five years.",
        ] },
        { h: "Who pays?", body: [
          "DOT rules do not require your employer to pay for the SAP evaluation or treatment. Payment is between you and your employer. A union contract or your health insurance may cover some of it, especially treatment, so it is worth asking.",
        ] },
        { h: "The biggest cost is time off the road", body: [
          "For most drivers, the largest cost is lost pay while you wait. Moving quickly through each step is the best way to keep the total down:",
          [
            "Book your initial evaluation as soon as you can.",
            "Designate your SAP in the Clearinghouse right away if you hold a CDL.",
            "Start your education or treatment quickly and keep proof of completion.",
            "Have your DER's name and contact ready so reports are not delayed.",
          ],
        ] },
        { h: "Cost should not stand between you and your career", body: [
          "If money is tight right now, please still call us. We will walk you through exactly what you will pay us, help you think through what your employer, union or insurance might cover, and point you toward options for the next steps.",
          "Our price is flat and honest because you have enough to worry about. Let us take one worry off your plate.",
        ] },
      ],
      faq: [
        { q: "Is the $550 the total cost?", a: "It covers everything your SAP does. Education or treatment, the return-to-duty test and follow-up tests are separate costs set by those providers." },
        { q: "Will my insurance pay for treatment?", a: "Sometimes. Check your health plan, union contract or employee assistance program. Ask the treatment program what they accept." },
        { q: "Is a cheaper SAP just as good?", a: "Any DOT-qualified SAP can do the evaluation, but check what the price includes. Missing reports or slow follow-up can cost you more in lost work." },
      ],
    },
    es: {
      slug: "costo-programa-sap-california",
      tag: "Costos",
      title: "¿Cuánto cuesta un programa SAP en California?",
      description: "Cada costo del proceso de regreso al trabajo del DOT, cuáles son fijos, cuáles cambian y quién paga. Nuestro programa SAP completo cuesta $550 fijos.",
      intro: "Cuando ya está sin trabajar y preocupado por las cuentas, lo último que necesita es un cobro sorpresa. Le entendemos. El proceso de regreso al trabajo tiene algunos costos. Algunos son fijos y otros dependen de lo que su SAP recomiende. Aquí se los explicamos claramente para que pueda planear y el dinero no sea lo que le impida volver a trabajar.",
      sections: [
        { h: "El pago del SAP", body: [
          "Nuestro programa SAP completo en All Minds Clear Family Therapy, Inc. cuesta **$550 fijos**. Incluye:",
          [
            "Su primera evaluación SAP, en persona o por video en vivo",
            "Su recomendación de educación o tratamiento",
            "Su evaluación de seguimiento",
            "Todos los reportes al DER de su empleador",
            "Reportes al Clearinghouse si tiene CDL",
            "Su plan de pruebas de seguimiento",
          ],
          "El precio de un SAP cambia de un lugar a otro. Cuando compare, pregunte si la evaluación de seguimiento y los reportes están incluidos o se cobran aparte.",
        ] },
        { h: "Costos que dependen de su caso", body: [
          "**Educación o tratamiento.** Lo cobra el programa al que usted va, no su SAP. Un curso corto de educación casi siempre cuesta mucho menos que un tratamiento. Su SAP recomienda lo que su caso necesita y el programa pone el precio.",
          "**La prueba de regreso al trabajo.** La pide su empleador y se toma con observación directa.",
          "**Las pruebas de seguimiento.** Por lo menos seis en su primer año de regreso, y tal vez más, hasta por cinco años.",
        ] },
        { h: "¿Quién paga?", body: [
          "Las reglas del DOT no obligan a su empleador a pagar la evaluación SAP ni el tratamiento. El pago queda entre usted y su empleador. Un contrato de sindicato o su seguro médico pueden pagar una parte, sobre todo el tratamiento. Vale la pena preguntar.",
        ] },
        { h: "El costo más grande es el tiempo sin trabajar", body: [
          "Para la mayoría de los choferes, lo que más cuesta es el sueldo perdido mientras espera. Moverse rápido en cada paso es la mejor forma de gastar menos:",
          [
            "Haga su cita para la primera evaluación lo antes posible.",
            "Si tiene CDL, nombre a su SAP en el Clearinghouse de inmediato.",
            "Empiece su educación o tratamiento pronto y guarde la prueba de que terminó.",
            "Tenga listo el nombre y contacto de su DER para que los reportes no se atrasen.",
          ],
        ] },
        { h: "El dinero no debe ser lo que le separe de su carrera", body: [
          "Si el dinero está apretado ahora, llámenos de todos modos. Le explicamos exactamente lo que nos va a pagar, le ayudamos a ver qué podría cubrir su empleador, su sindicato o su seguro, y le orientamos sobre opciones para los siguientes pasos.",
          "Nuestro precio es fijo y honesto porque usted ya tiene suficientes preocupaciones. Déjenos quitarle una.",
        ] },
      ],
      faq: [
        { q: "¿Los $550 son el costo total?", a: "Cubren todo lo que hace su SAP. La educación o el tratamiento, la prueba de regreso y las pruebas de seguimiento se pagan aparte a esos proveedores." },
        { q: "¿Mi seguro paga el tratamiento?", a: "A veces. Revise su seguro médico, su contrato de sindicato o su programa de ayuda al empleado. Pregunte al programa qué aceptan." },
        { q: "¿Un SAP más barato es igual de bueno?", a: "Cualquier SAP calificado por el DOT puede hacer la evaluación, pero revise qué incluye el precio. Reportes que faltan o seguimiento lento le pueden costar más en trabajo perdido." },
      ],
    },
  },

  {
    id: "online",
    approved: false,
    updated: "2026-12-06",
    en: {
      slug: "online-sap-evaluation",
      tag: "Remote",
      title: "Can you do a SAP evaluation online?",
      description: "Yes, DOT rules allow face-to-face SAP evaluations by live video. Here is when it is allowed, what counts, and how to prepare for a remote evaluation.",
      intro: "Good news: yes. If getting to an office is hard right now, because of distance, work, kids or just nerves, you may be able to do your evaluation from home. DOT rules (49 CFR 40.291) allow a face-to-face SAP evaluation either in person or by live video. Your SAP makes the call, and a video evaluation has to meet a few requirements. Here is what to know so you feel ready.",
      sections: [
        { h: "What the rule says", body: [
          "SAP evaluations must be face-to-face. That used to mean in person only. DOT now allows a remote evaluation when the technology lets you and your SAP see and hear each other in real time, clearly enough for your SAP to gather the same information they would in person, with secure, confidential communication.",
          "Your SAP also has to stay within the geographic limits of their license or credential. In practice, that usually means you need to be located in a state where your SAP is licensed during the video session.",
        ] },
        { h: "What does not count", body: [
          [
            "A phone call with no video",
            "A text or email exchange",
            "An online questionnaire you fill out alone",
            "A recorded video instead of a live conversation",
          ],
        ] },
        { h: "Who decides: in person or video?", body: [
          "Your SAP decides, based on what is clinically appropriate for your case. Your employer cannot require one or the other. Some SAPs prefer in-person for certain situations. [[confirm]] Mabel offers live video evaluations for clients located in California.",
        ] },
        { h: "How to prepare for a video evaluation", body: [
          [
            "Use a phone, tablet or computer with a working camera and microphone.",
            "Find a private, quiet room. Not your truck cab at a busy stop, and not with other people around.",
            "Check your internet connection before the appointment. A dropped or frozen call can mean rescheduling.",
            "Have your photo ID, your violation paperwork, and your DER's name and contact information ready.",
            "Plan to give the session your full attention for the whole appointment.",
          ],
        ] },
        { h: "Is the follow-up evaluation online too?", body: [
          "It can be. The same face-to-face rule applies to the follow-up evaluation, so your SAP can also hold it by live video when appropriate.",
        ] },
        { h: "We will make it easy", body: [
          "Nervous about the camera, or not sure your phone will work? That is completely normal. When you book, tell us what you have, and we will help you get set up and feel comfortable before your evaluation starts.",
          "Whether you come to our Riverside office or join by video, you will get the same respect, the same care and the same clear next steps.",
        ] },
      ],
      faq: [
        { q: "Is an online SAP evaluation legitimate?", a: "Yes, when it is a live, face-to-face video session with a DOT-qualified SAP who is licensed where you are. Phone-only or questionnaire evaluations do not count." },
        { q: "Can I do my evaluation from another state?", a: "Only if your SAP's license allows it. Tell your SAP where you will be during the session before you book." },
        { q: "Can my employer make me go in person?", a: "No. Your SAP decides whether in person or video is appropriate for your case." },
      ],
    },
    es: {
      slug: "evaluacion-sap-en-linea",
      tag: "A distancia",
      title: "¿Se puede hacer la evaluación SAP en línea?",
      description: "Sí. Las reglas del DOT permiten evaluaciones SAP cara a cara por video en vivo. Aquí le decimos cuándo se permite, qué cuenta y cómo prepararse.",
      intro: "Buenas noticias: sí. Si ahora le cuesta llegar a una oficina, por la distancia, el trabajo, los niños o los nervios, tal vez pueda hacer su evaluación desde su casa. Las reglas del DOT (49 CFR 40.291) permiten una evaluación SAP cara a cara, en persona o por video en vivo. Su SAP decide, y el video tiene que cumplir algunos requisitos. Aquí le decimos lo que necesita saber para sentirse listo.",
      sections: [
        { h: "Lo que dice la regla", body: [
          "Las evaluaciones SAP tienen que ser cara a cara. Antes eso significaba solo en persona. Ahora el DOT permite hacerla a distancia si la tecnología deja que usted y su SAP se vean y se oigan en vivo, con buena calidad, y de forma segura y privada.",
          "Su SAP también tiene que respetar los límites de su licencia. Casi siempre eso quiere decir que usted debe estar en un estado donde su SAP tiene licencia durante el video.",
        ] },
        { h: "Lo que no cuenta", body: [
          [
            "Una llamada sin video",
            "Mensajes de texto o correos",
            "Un cuestionario en línea que llena solo",
            "Un video grabado en vez de una conversación en vivo",
          ],
        ] },
        { h: "¿Quién decide: en persona o por video?", body: [
          "Su SAP decide, según lo que es mejor para su caso. Su empleador no puede exigir una u otra. [[confirm]] Mabel ofrece evaluaciones por video en vivo para clientes en California. Las evaluaciones son en inglés.",
        ] },
        { h: "Cómo prepararse para la evaluación por video", body: [
          [
            "Use un teléfono, tableta o computadora con cámara y micrófono que funcionen.",
            "Busque un cuarto privado y callado. No en la cabina del camión en una parada llena de gente.",
            "Revise su internet antes de la cita. Si la llamada se corta, tal vez tenga que hacer otra cita.",
            "Tenga a mano su identificación con foto, sus papeles de la violación y el nombre y contacto de su DER.",
            "Dé toda su atención durante toda la cita.",
          ],
        ] },
        { h: "¿La evaluación de seguimiento también puede ser en línea?", body: [
          "Sí, puede ser. La misma regla de cara a cara aplica, así que su SAP también la puede hacer por video en vivo cuando es apropiado.",
        ] },
        { h: "Se lo hacemos fácil", body: [
          "¿Le da nervios la cámara o no sabe si su teléfono va a funcionar? Es muy normal. Cuando haga su cita, díganos qué equipo tiene y le ayudamos a prepararse y sentirse cómodo antes de empezar.",
          "Ya sea que venga a nuestra oficina en Riverside o por video, va a recibir el mismo respeto, el mismo cuidado y los mismos pasos claros.",
        ] },
      ],
      faq: [
        { q: "¿Una evaluación SAP en línea es válida?", a: "Sí, si es por video en vivo, cara a cara, con un SAP calificado por el DOT que tiene licencia donde usted está. Las llamadas sin video o los cuestionarios no cuentan." },
        { q: "¿Puedo hacer mi evaluación desde otro estado?", a: "Solo si la licencia de su SAP lo permite. Dígale a su SAP dónde va a estar antes de hacer la cita." },
        { q: "¿Mi empleador me puede obligar a ir en persona?", a: "No. Su SAP decide si es mejor en persona o por video para su caso." },
      ],
    },
  },

  {
    id: "der-guide",
    approved: false,
    updated: "2026-12-06",
    en: {
      slug: "der-guide-sap-process",
      tag: "Employers",
      title: "A DER's guide to the SAP process",
      description: "What a Designated Employer Representative must do, report and keep when an employee has a DOT drug or alcohol violation, step by step under 49 CFR Part 40.",
      intro: "When one of your people has a DOT drug or alcohol violation, it is hard on everyone: the employee, their family and your team. As the Designated Employer Representative (DER), you have specific duties under 49 CFR Part 40, and handling them well protects your company and gives your employee a fair, steady path back. Here is a step-by-step checklist, from removal to the last follow-up test.",
      sections: [
        { h: "1. Remove the employee from safety-sensitive work", body: [
          "Remove the employee from safety-sensitive functions immediately after a verified positive, a refusal, or another violation. They cannot return until the full return-to-duty process is done.",
        ] },
        { h: "2. Provide a SAP list", body: [
          "Give the employee a list of DOT-qualified SAPs who are readily available to them and acceptable to you, with names, addresses and phone numbers. You cannot charge for the list. Your C/TPA or another service agent can provide it for you.",
          "You are not required to pay for the SAP evaluation or treatment, or to offer the employee a second chance. Payment is between you and the employee, and may be covered by a labor agreement or health benefits.",
        ] },
        { h: "3. Receive the SAP's reports", body: [
          "The SAP sends reports directly to you, not through a third party (they may send a copy to your C/TPA at the same time). You will receive:",
          [
            "The initial evaluation report with the education and/or treatment recommendation.",
            "The follow-up evaluation report, saying whether the employee complied.",
            "The follow-up testing plan, if the employee complied.",
          ],
          "No one at your company can change the SAP's recommendations. You also cannot seek a second SAP evaluation once a qualified SAP has evaluated the employee.",
        ] },
        { h: "4. Order the return-to-duty test", body: [
          "If you choose to return the employee to safety-sensitive work, you must make sure they take a return-to-duty test after the SAP reports compliance. Drug tests for return to duty are collected under direct observation. The employee needs a negative drug result and/or an alcohol concentration below 0.02.",
          "You are not required to return the employee to work, even if they pass.",
        ] },
        { h: "5. Report to the Clearinghouse (FMCSA employers)", body: [
          "For CDL drivers, you or your C/TPA report the negative return-to-duty result, which changes the driver's status to \"not prohibited.\" Later, you report the date the driver completed all follow-up tests.",
        ] },
        { h: "6. Carry out follow-up testing exactly as written", body: [
          [
            "At least six unannounced follow-up tests in the first 12 months of safety-sensitive duty, plus anything more the SAP orders, for up to five years.",
            "Tests must be unannounced, with no pattern and no advance notice. Do not share the schedule with the employee.",
            "Random tests do not count toward follow-up tests.",
            "A cancelled follow-up test does not count. Recollect.",
            "Follow-up drug tests are collected under direct observation.",
            "The plan follows the employee to new DOT employers. If you hire someone with an open plan, get it from the previous employer and continue it.",
          ],
        ] },
        { h: "7. Keep the records", body: [
          "Keep SAP reports for five years from the date you receive them.",
        ] },
        { h: "A partner you can count on", body: [
          "Most employers do not deal with a violation often, so it is normal to have questions. We are glad to answer them. When you refer an employee to us, we send reports straight to you, on time, and treat your employee with dignity so they can come back focused and ready.",
          "Supporting an employee through return to duty, when it is right for your company, can turn a hard moment into loyalty that lasts. We will meet you halfway on the paperwork.",
        ] },
      ],
      faq: [
        { q: "Do we have to pay for the employee's SAP evaluation?", a: "No. DOT rules leave payment to the employer and employee. Labor agreements or health benefits may apply." },
        { q: "Can we change the SAP's treatment recommendation?", a: "No. Only the SAP who evaluated the employee can modify the recommendation." },
        { q: "Do random tests count toward follow-up tests?", a: "No. Follow-up tests are separate and must follow the SAP's plan." },
      ],
    },
    es: {
      slug: "guia-der-proceso-sap",
      tag: "Empleadores",
      title: "Guía del proceso SAP para el DER",
      description: "Lo que el representante designado del empleador (DER) tiene que hacer, reportar y guardar cuando un empleado tiene una violación de drogas o alcohol del DOT.",
      intro: "Cuando uno de sus empleados tiene una violación de drogas o alcohol del DOT, es difícil para todos: para el empleado, su familia y su equipo. Como DER (representante designado del empleador), usted tiene deberes bajo la regla 49 CFR Parte 40. Cumplirlos bien protege a su empresa y le da a su empleado un camino justo y firme de regreso. Esta es una lista paso a paso, desde retirar al empleado hasta la última prueba de seguimiento.",
      sections: [
        { h: "1. Retire al empleado del trabajo de seguridad", body: [
          "Retire al empleado de sus funciones de seguridad de inmediato después de un positivo confirmado, una negativa a la prueba u otra violación. No puede regresar hasta terminar todo el proceso.",
        ] },
        { h: "2. Dé una lista de SAP", body: [
          "Dé al empleado una lista de SAP calificados por el DOT que estén disponibles para él y que usted acepte, con nombre, dirección y teléfono. No puede cobrar por la lista. Su C/TPA u otro proveedor la puede dar por usted.",
          "No está obligado a pagar la evaluación SAP ni el tratamiento, ni a darle otra oportunidad al empleado. El pago queda entre usted y el empleado, y puede estar cubierto por un contrato laboral o beneficios de salud.",
        ] },
        { h: "3. Reciba los reportes del SAP", body: [
          "El SAP le manda los reportes directo a usted, no por medio de otra persona (puede mandar una copia a su C/TPA al mismo tiempo). Usted recibe:",
          [
            "El reporte de la primera evaluación con la recomendación de educación y/o tratamiento.",
            "El reporte de la evaluación de seguimiento, que dice si el empleado cumplió.",
            "El plan de pruebas de seguimiento, si el empleado cumplió.",
          ],
          "Nadie en su empresa puede cambiar las recomendaciones del SAP. Tampoco puede buscar una segunda evaluación SAP si un SAP calificado ya evaluó al empleado.",
        ] },
        { h: "4. Pida la prueba de regreso al trabajo", body: [
          "Si decide regresar al empleado a su trabajo de seguridad, tiene que asegurarse de que haga la prueba de regreso después de que el SAP reporte que cumplió. La prueba de drogas de regreso se toma con observación directa. El empleado necesita un resultado negativo de drogas y/o un resultado de alcohol menor de 0.02.",
          "No está obligado a regresar al empleado al trabajo, aunque pase la prueba.",
        ] },
        { h: "5. Reporte al Clearinghouse (empleadores de la FMCSA)", body: [
          "Para choferes con CDL, usted o su C/TPA reportan el resultado negativo de la prueba de regreso. Eso cambia el estatus del chofer a \"no prohibido\". Después, reporta la fecha en que el chofer terminó todas las pruebas de seguimiento.",
        ] },
        { h: "6. Haga las pruebas de seguimiento tal como están escritas", body: [
          [
            "Por lo menos seis pruebas sin aviso en los primeros 12 meses de trabajo de seguridad, más las que pida el SAP, hasta por cinco años.",
            "Las pruebas tienen que ser sin aviso y sin patrón. No le diga el calendario al empleado.",
            "Las pruebas al azar no cuentan como pruebas de seguimiento.",
            "Una prueba de seguimiento cancelada no cuenta. Hay que repetirla.",
            "Las pruebas de drogas de seguimiento se toman con observación directa.",
            "El plan sigue al empleado a nuevos empleadores del DOT. Si contrata a alguien con un plan abierto, pida el plan al empleador anterior y continúelo.",
          ],
        ] },
        { h: "7. Guarde los récords", body: [
          "Guarde los reportes del SAP por cinco años desde la fecha en que los recibe.",
        ] },
        { h: "Un aliado con quien contar", body: [
          "La mayoría de los empleadores no ven violaciones muy seguido, así que es normal tener preguntas. Con gusto las contestamos. Cuando nos refiere a un empleado, le mandamos los reportes directo y a tiempo, y tratamos a su empleado con dignidad para que regrese enfocado y listo.",
          "Apoyar a un empleado en su regreso, cuando es lo correcto para su empresa, puede convertir un momento difícil en lealtad que dura. Nosotros le ayudamos con el papeleo.",
        ] },
      ],
      faq: [
        { q: "¿Tenemos que pagar la evaluación SAP del empleado?", a: "No. Las reglas del DOT dejan el pago entre el empleador y el empleado. Puede aplicar un contrato laboral o beneficios de salud." },
        { q: "¿Podemos cambiar la recomendación del SAP?", a: "No. Solo el SAP que evaluó al empleado puede cambiar la recomendación." },
        { q: "¿Las pruebas al azar cuentan como pruebas de seguimiento?", a: "No. Las pruebas de seguimiento son aparte y siguen el plan del SAP." },
      ],
    },
  },

  {
    id: "follow-up",
    approved: false,
    updated: "2026-12-06",
    en: {
      slug: "dot-follow-up-testing",
      tag: "Follow-up",
      title: "Follow-up testing: what to expect for 1 to 5 years",
      description: "How DOT follow-up testing works after you return to duty: at least six unannounced tests in year one, up to five years total, and how to keep your record clean.",
      intro: "First, congratulations. If you are reading this, you are back at work or close to it, and that took real effort. Follow-up testing is the last stretch of the road. It can feel like a lot, but it is also your proof, test after test, that you are doing well. Here is what to expect so nothing catches you off guard.",
      sections: [
        { h: "The minimum: six tests in your first year", body: [
          "Every follow-up plan includes at least six unannounced tests in your first 12 months back on safety-sensitive duty. That minimum cannot be lowered by anyone.",
        ] },
        { h: "How long it can last", body: [
          "Your SAP can require more than six tests in the first year, and can continue follow-up testing for up to four more years, five years total. After the first year, your SAP can also end follow-up testing early. The plan is based on your individual case.",
        ] },
        { h: "What gets tested", body: [
          "Your SAP decides whether your follow-up tests check for drugs, alcohol, or both. It can include alcohol testing even if your violation was for drugs, or the other way around.",
          "Follow-up drug tests are collected under direct observation.",
        ] },
        { h: "You will not know the dates", body: [
          "Follow-up tests are unannounced. Your SAP sets how many tests happen, not the dates, and you will not see the schedule. When you are called, go right away. Not showing up or delaying can count as a refusal, which is a new violation.",
        ] },
        { h: "Follow-up testing is separate from random testing", body: [
          "You may still be in your employer's random testing pool. Random tests do not count toward your follow-up tests, so you may be tested more often than other drivers. If a follow-up test is cancelled, it does not count and must be done again.",
        ] },
        { h: "Changing jobs does not reset the clock", body: [
          "Your follow-up plan follows you to any new DOT-regulated employer, and through breaks in service. Your new employer gets the plan from your previous employer and continues it. For CDL drivers, the employer reports the date you finish all follow-up tests to the Clearinghouse.",
        ] },
        { h: "How to keep your record clean", body: [
          [
            "Answer your phone and respond to test notices right away.",
            "Keep any aftercare or support your SAP recommended.",
            "Tell the collector about prescription medications through the proper process, and keep your prescriptions current.",
            "Keep copies of your SAP reports. A new employer will need them.",
          ],
        ] },
        { h: "You have already done the hardest part", body: [
          "Follow-up testing is not a punishment. It is the road that takes you from \"back at work\" to \"this is behind me.\" Every clean test is a step forward.",
          "If anything changes along the way, a new job, a new medication, or just a hard week, reach out. We are still in your corner, and we would much rather help early than see you start over.",
        ] },
      ],
      faq: [
        { q: "How many follow-up tests will I have?", a: "At least six in your first 12 months back. Your SAP may order more, for up to five years total." },
        { q: "Can I find out when my tests are?", a: "No. Follow-up tests are unannounced and the schedule is not shared with you." },
        { q: "Do my follow-up tests start over if I change jobs?", a: "No. The plan follows you. Your new employer picks up where your last one left off." },
      ],
    },
    es: {
      slug: "pruebas-de-seguimiento-dot",
      tag: "Seguimiento",
      title: "Pruebas de seguimiento: qué esperar de 1 a 5 años",
      description: "Cómo funcionan las pruebas de seguimiento del DOT después de regresar: por lo menos seis pruebas sin aviso en el primer año, hasta cinco años en total.",
      intro: "Primero, felicidades. Si está leyendo esto, ya volvió al trabajo o está muy cerca, y eso le costó esfuerzo. Las pruebas de seguimiento son el último tramo del camino. Pueden parecer mucho, pero también son su prueba, una tras otra, de que le va bien. Aquí le decimos qué esperar para que nada le tome por sorpresa.",
      sections: [
        { h: "Lo mínimo: seis pruebas en su primer año", body: [
          "Todo plan de seguimiento tiene por lo menos seis pruebas sin aviso en sus primeros 12 meses de regreso al trabajo de seguridad. Nadie puede bajar ese mínimo.",
        ] },
        { h: "Cuánto puede durar", body: [
          "Su SAP puede pedir más de seis pruebas en el primer año y puede seguir con las pruebas hasta cuatro años más, cinco años en total. Después del primer año, su SAP también puede terminar las pruebas antes. El plan depende de su caso.",
        ] },
        { h: "Qué se prueba", body: [
          "Su SAP decide si las pruebas de seguimiento son de drogas, de alcohol o de las dos. Puede incluir alcohol aunque su violación fue por drogas, o al revés.",
          "Las pruebas de drogas de seguimiento se toman con observación directa.",
        ] },
        { h: "Usted no va a saber las fechas", body: [
          "Las pruebas de seguimiento son sin aviso. Su SAP decide cuántas pruebas hay, no las fechas, y usted no ve el calendario. Cuando le llamen, vaya de inmediato. No ir o tardarse puede contar como negarse a la prueba, y eso es una nueva violación.",
        ] },
        { h: "Las pruebas de seguimiento son aparte de las pruebas al azar", body: [
          "Puede seguir en el grupo de pruebas al azar de su empleador. Las pruebas al azar no cuentan como pruebas de seguimiento, así que tal vez le hagan pruebas más seguido que a otros choferes. Si una prueba de seguimiento se cancela, no cuenta y hay que repetirla.",
        ] },
        { h: "Cambiar de trabajo no reinicia el plan", body: [
          "Su plan de seguimiento le sigue a cualquier nuevo empleador del DOT, aunque pase tiempo sin trabajar. Su nuevo empleador pide el plan a su empleador anterior y lo continúa. Si tiene CDL, el empleador reporta al Clearinghouse la fecha en que usted termina todas las pruebas.",
        ] },
        { h: "Cómo mantener limpio su récord", body: [
          [
            "Conteste su teléfono y responda a los avisos de prueba de inmediato.",
            "Siga con el apoyo o los grupos que su SAP recomendó.",
            "Si toma medicinas con receta, infórmelo por el proceso correcto y mantenga sus recetas al día.",
            "Guarde copias de los reportes de su SAP. Un nuevo empleador los va a necesitar.",
          ],
        ] },
        { h: "Ya hizo lo más difícil", body: [
          "Las pruebas de seguimiento no son un castigo. Son el camino que le lleva de \"ya volví al trabajo\" a \"esto ya quedó atrás\". Cada prueba limpia es un paso adelante.",
          "Si algo cambia en el camino, un nuevo trabajo, una nueva medicina o simplemente una semana difícil, llámenos. Seguimos de su lado, y preferimos ayudarle a tiempo que verle empezar de nuevo.",
        ] },
      ],
      faq: [
        { q: "¿Cuántas pruebas de seguimiento voy a tener?", a: "Por lo menos seis en sus primeros 12 meses de regreso. Su SAP puede pedir más, hasta por cinco años en total." },
        { q: "¿Puedo saber cuándo son mis pruebas?", a: "No. Las pruebas son sin aviso y no le comparten el calendario." },
        { q: "¿Mis pruebas empiezan de nuevo si cambio de trabajo?", a: "No. El plan le sigue. Su nuevo empleador continúa donde se quedó el anterior." },
      ],
    },
  },
];

/** Articles that may be built: all of them in review mode, only approved ones once live. */
export function publishedArticles(review: boolean): Article[] {
  return review ? articles : articles.filter((a) => a.approved);
}

export const articleHref = (lang: Lang, slug: string) => (lang === "es" ? `/es/articulos/${slug}/` : `/articles/${slug}/`);
export const articlesIndexHref = (lang: Lang) => (lang === "es" ? "/es/articulos/" : "/articles/");
