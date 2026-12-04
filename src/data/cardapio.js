const FOTO_CATEGORIA = {
  entradas: 'tabua-frios',
  saladas: 'saladas',
  individuais: 'fettuccine-medalhao',
  compartilhados: 'parmegiana',
  sobremesas: 'cheesecake',
  drinks: 'drink-happy-hour',
  'sem-alcool': 'sem-alcool',
  cervejas: 'cervejas',
  destilados: 'destilados',
  vinhos: 'vinhos',
};

const FOTO_ITEM = {
  'Tábua de Frios': 'tabua-frios',
  Bruschetta: 'bruschetta',
  'Mix de Boteco': 'mix-boteco',
  'Tartar de Filé': 'tartar',
  'Bombom Crocante de Camarão': 'bombom-crocante-camarao',
  'Filé Mignon com Shimeji': 'file-mignon-shimeji-merak',
  'Brie Empanado': 'brie-empanado-merak',
  'Feijuca Merak (1 pessoa)': 'feijuca',
  'Feijuca Merak (2 pessoas)': 'feijuca',
  'Fettuccine com Medalhão ao Molho Roti': 'fettuccine-medalhao',
  'Risoto Grana Padano com Ancho': 'risoto-grana-padano',
  'Polvo com Purê de Mandioquinha': 'polvo-pure-960',
  Parmegiana: 'parmegiana',
  'Parmegiana Merak': 'parmegiana',
  'Parmegiana ao Molho de Camarões': 'parmegiana',
  Cheesecake: 'cheesecake',
};

export const CATEGORIAS = [
  { id: 'entradas', nome: 'Entradas & Petiscos' },
  { id: 'saladas', nome: 'Saladas' },
  { id: 'individuais', nome: 'À la carte · Individuais' },
  { id: 'compartilhados', nome: 'À la carte · Compartilhados' },
  { id: 'sobremesas', nome: 'Sobremesas' },
  { id: 'drinks', nome: 'Drinks' },
  { id: 'sem-alcool', nome: 'Sem álcool' },
  { id: 'cervejas', nome: 'Chopp & Cervejas' },
  { id: 'destilados', nome: 'Destilados' },
  { id: 'vinhos', nome: 'Vinhos & Espumantes' },
];

// Cada item: [nome, preço, descrição, destaque na página inicial]
const ITENS = {
  entradas: [
    ['Camarão ao Alho e Óleo', 149, '400g de camarão salteado em azeite e alho.'],
    [
      'Camarão Empanado',
      169,
      '400g de camarão crocante empanado na panko. Acompanha geleia de frutas vermelhas.',
    ],
    [
      'Ceviche de Tilápia',
      80,
      '200g de cubos de tilápia fresca marinados em suco de limão, cebola roxa, coentro, pimenta dedo de moça e azeite. Acompanha torradas.',
    ],
    [
      'Ceviche de Salmão',
      90,
      '200g de cubos de salmão fresco marinados em suco de limão, cebola roxa, coentro, pimenta dedo de moça e azeite. Acompanha torradas.',
    ],
    [
      'Ceviche Misto',
      110,
      '200g de mix de camarão, polvo e salmão marinados em suco de limão, cebola roxa, coentro, pimenta dedo de moça e azeite. Acompanha torradas.',
    ],
    [
      'Camarão à Provençal',
      145,
      '400g de camarão puxado na manteiga com alho e ervas de Provence (alecrim, sálvia e tomilho).',
    ],
    ['Bombom Crocante de Camarão', 155, '500g de camarões recheados com cream cheese, empanados e fritos.'],
    [
      'Misto à Provençal',
      120,
      '200g de polvo e 200g de camarão puxados na manteiga com alho e ervas de provolone (alecrim, sálvia e tomilho).',
    ],
    ['Batatas Rústicas Tradicionais', 70, '500g de batata tipo rústica. Acompanha aioli de alho defumado.'],
    [
      'Batata Frita Tradicional com Queijo e Bacon',
      60,
      '500g de batata palito. Acompanha aioli de alho defumado.',
    ],
    [
      'Pasteizinhos Mistos',
      90,
      '10 un. de pastéis (2 de carne de sol com queijo, 2 de camarão, 2 de queijo provolone, 2 de frango com catupiry, 2 de pizza).',
    ],
    [
      'Medalhão de Fraldinha',
      110,
      '500g de medalhão de fraldinha recheados com pepperoni, queijo provolone e muçarela. Acompanha purê de batata.',
    ],
    [
      'Fraldinha Nobre ao Provolone',
      190,
      '600g de fraldinha premium recheada com queijo provolone derretido, levemente defumado. Acompanha purê de mandioquinha, legumes grelhados e farofa de alho.',
    ],
    [
      'Burrata Merak',
      130,
      'Burrata tradicional, tomates confit, rúcula, presunto tipo Parma, maçã e figos assados, molho pesto e torradas.',
    ],
    [
      'Tábua de Frios',
      139,
      'Salaminho, presunto tipo parma, azeitona, palmito, presunto, provolone, muçarela, gorgonzola, lombo cozido defumado, frutas, mix de castanhas e geleia de frutas.',
      true,
    ],
    [
      'Filé Mignon com Gorgonzola',
      170,
      '500g de tiras de filé mignon acebolado finalizado com molho gorgonzola. Acompanha torradas.',
    ],
    [
      'Filé Mignon com Shimeji',
      160,
      '500g de tiras de filé mignon acebolado com cogumelo shimeji ao molho de cerveja preta. Acompanha fritas.',
    ],
    [
      'Frango à Passarinho',
      80,
      '800g de coxinha da asa, tulipa e peito de frango frito. Finalizado com cebola caramelizada e molho da casa.',
    ],
    [
      'Chapa de Ancho a Palito',
      150,
      '600g de ancho cortado a palito. Acompanha batatas rústicas com queijo muçarela, bacon e chimichurri.',
    ],
    [
      'Chapa de Carne Serenada',
      150,
      '500g de carne serenada, com mandioca temperada puxada na manteiga e queijo coalho.',
    ],
    [
      'Chapa de Pirarucu',
      150,
      '500g de cubos de pirarucu puxados na manteiga com batatas, alcaparras e champignon. Finalizados com salsinha fresca.',
    ],
    [
      'Chapa de Ancho ao Gorgonzola',
      180,
      '600g de bifes de ancho na chapa, gratinados com queijo muçarela e gorgonzola. Acompanha batata rústica.',
    ],
    [
      'Pancetta',
      80,
      '500g de barriga de porco crocante, com toque de limão. Acompanha molho aioli de alho defumado.',
    ],
    ['Bolinho Chambari', 100, 'Bolinho tradicional de chambari com mandioca e aioli de alho defumado.'],
    [
      'Bolinho de Carne de Sol com Queijo',
      90,
      '500g de bolinho de carne de sol com queijo. Acompanha molho barbecue.',
    ],
    [
      'Bolinho de Bacalhau',
      100,
      '400g do tradicional bolinho de bacalhau. Acompanha limão e aioli de alho defumado.',
    ],
    ['Bolinho de Feijoada', 75, 'Bolinho tradicional de feijoada.'],
    [
      'Picanha com Molho 4 Queijos',
      180,
      '500g de tiras de picanha grelhada com cebola, queijo coalho e batatas rústicas. Acompanha creme de queijo tipo fondue.',
    ],
    [
      'Isca de Picanha com Mandioca',
      170,
      '500g de tiras de picanha grelhada. Acompanha mandioca salteada na manteiga de garrafa e paçoca.',
    ],
    [
      'Bruschetta',
      90,
      'Pão da casa tostado, tomates assados, creme de ricota, presunto tipo parma e molho pesto.',
    ],
    [
      'Mix de Boteco',
      190,
      'Mix de bolinho de carne de sol, bolinho de feijoada, batata frita, quibe frito, bolinho de chambari e disco de carne.',
      true,
    ],
    [
      'Brie Empanado',
      100,
      'Queijo brie empanado crocante e suculento. Acompanha geleia de damasco com mel e torradas.',
    ],
    ['Filé Acebolado', 170, '500g de tiras de filé mignon acebolado. Acompanha fritas com queijo muçarela.'],
    ['Quibe Frito', 69, '400g de quibe frito, acompanha aioli de alho defumado e limão.'],
    [
      'Polvo ao Vinagrete',
      90,
      '150g de polvo marinado, com tomate, cebola roxa, coentro, limão, pimentão, pimenta dedo de moça e azeite. Acompanha torradas.',
    ],
    [
      'Vinagrete de Camarão',
      90,
      'Em cesta de massa de pastel, camarão marinado, com tomate, cebola roxa, coentro, limão, pimentão, pimenta dedo de moça e azeite.',
    ],
    [
      'Disco de Carne',
      70,
      '500g de disco de carne empanado e crocante, recheado com queijo. Acompanha aioli de alho defumado.',
    ],
    [
      'Tartar de Filé',
      90,
      'Filé mignon finamente cortado, ao tempero de cebola, alcaparras e mostarda. Acompanha gema e torradas da casa.',
    ],
    [
      'Lagosta ao Molho de Manteiga e Legumes',
      210,
      '600g de lagosta finalizadas com molho de manteiga e vinho branco. Acompanha mix de legumes da casa.',
    ],
    [
      'Enroladinho de Parma e Brie',
      80,
      'Queijo brie, pera, mostarda, mel e rúcula enrolados no parma. Finalizado com mix de castanhas e redução de balsâmico.',
    ],
    [
      'Gourjon de Tilápia',
      80,
      '500g de tiras de filé de tilápia empanada. Acompanha aioli de alho defumado e limão.',
    ],
    [
      'Tilápia Recheada',
      149,
      'Tilápia inteira de aprox. 1kg frita, recheada com farofa, ovo e camarão. Acompanha vinagrete, arroz branco e feijão verde. Tempo de preparo: 1 hora.',
    ],
  ],
  saladas: [
    [
      'Salada com Frango Crocante',
      55,
      'Mix de folhas, 150g de filé de frango empanado na panko, parmesão ralado, tomate cereja, croutons e molho da casa à base de alcaparras e mostarda.',
    ],
    [
      'Salada de Filé Mignon',
      70,
      'Mix de folhas, 200g de filé mignon, cebola roxa, tomate confit, castanhas. Finalizado com molho balsâmico.',
    ],
    [
      'Salada de Salmão',
      80,
      'Salada fresca e leve com 150g de lascas de salmão grelhado, mix de folhas verdes, tomate cereja, cebola roxa e um toque de molho cítrico especial.',
    ],
    [
      'Salada Tropical',
      42,
      'Manga, cebola roxa, tomate cereja e cheiro verde. Finalizados com emulsão de azeite e limão.',
    ],
  ],
  individuais: [
    [
      'Feijuca Merak (1 pessoa)',
      50,
      'Somente aos sábados, 11h às 14h30. Feijoada com calabresa, paio, bacon, carne de sol e costelinha suína. Acompanha arroz branco, farofa, laranja e couve com alho crocante.',
    ],
    [
      'Feijuca Merak (2 pessoas)',
      90,
      'Somente aos sábados, 11h às 14h30. Feijoada com calabresa, paio, bacon, carne de sol e costelinha suína. Acompanha arroz branco, farofa, laranja e couve com alho crocante.',
    ],
    [
      'Ancho à Cavalo',
      70,
      '200g de bife ancho grelhado, arroz branco, ovo frito, farofinha, vinagrete e feijão tropeiro.',
    ],
    ['Picanha da Casa', 85, '200g de picanha grelhada, arroz biro biro, paçoca e vinagrete.'],
    ['Risoto de Shimeji', 90, 'Vegetariano. Risoto de cogumelo shimeji.'],
    ['Risoto de Limão e Salmão', 120, 'Risoto de limão siciliano com posta de salmão grelhado.'],
    ['Risoto de Camarão', 99, 'Risoto de camarão finalizado, molho de tomate fresco da casa e manjericão.'],
    [
      'Parmegiana',
      90,
      '200g de filé mignon empanado na panko, molho de tomate da casa e queijo muçarela. Acompanha arroz branco e fritas.',
    ],
    [
      'Tilápia à Moda Mediterrâneo',
      150,
      '500g de filé de tilápia grelhados, finalizados com manteiga de ervas, tomate cereja, azeitonas, alcaparras e champignon. Acompanha arroz de brócolis.',
    ],
    [
      'Steak au Poivre',
      90,
      '300g de medalhões de filé mignon com tradicional molho poivre. Acompanha batatas rústicas.',
    ],
    [
      'Fettuccine com Medalhão ao Molho Roti',
      90,
      'Macarrão tipo fettuccine ao molho bechamel. Acompanha 300g de medalhões de filé ao molho roti.',
    ],
    [
      'Fettuccine Cremoso com Parma Crocante',
      92,
      'Fettuccine puxado com camarões ao creme de queijo gorgonzola. Finalizados com crocante de parma.',
    ],
    [
      'Spaghetti ao Molho Branco com Camarão e Bacon',
      80,
      'Spaghetti puxado com camarão, bacon e tomate cereja ao molho branco. Finalizados com queijo parmesão.',
    ],
    [
      'Polvo com Purê de Mandioquinha',
      110,
      '200g de polvo grelhado e caramelizado no melaço de cana, com a cremosidade do purê de mandioquinha e legumes salteados. Finalizado com tomate cereja confit.',
      true,
    ],
    [
      'Filé ao Molho Madeira',
      100,
      '300g de medalhões de filé ao molho madeira. Acompanha arroz piamontese e batatas rústicas.',
    ],
    [
      'Salmão ao Molho Belle Meunière',
      119,
      '200g de posta de salmão ao molho à base de manteiga, alcaparras, camarões, salsinha e limão. Acompanha mix de legumes.',
    ],
    [
      'Pirarucu com Farofa de Banana da Terra',
      80,
      '250g de filé de pirarucu grelhado. Acompanha farofa de banana da terra e vinagrete da casa.',
    ],
    ['Filé Kids', 40, '150g de tirinhas de filé. Acompanha arroz branco e fritas.'],
    ['Massa Kids', 40, 'Macarrão tipo fettuccine, 150g de tirinhas de filé e molho de tomate da casa.'],
    [
      'Filé Maestro',
      145,
      '300g de filé mignon grelhado, molho de cogumelos com risoto tradicional. Servidos em casquinha crocante.',
    ],
    ['Risoto Grana Padano com Ancho', 145, 'Risoto de queijo Grana Padano com 200g de bife ancho.'],
  ],
  compartilhados: [
    [
      'Ancho Merak',
      180,
      'Serve 2 a 3 pessoas. 600g de ancho grelhado, aligot de batatas, legumes sauté e arroz de brócolis.',
    ],
    [
      'Picanha Merak',
      190,
      'Serve 2 a 3 pessoas. 600g de picanha grelhada, arroz branco, feijão tropeiro, paçoca, vinagrete, batata rústica e mandioca na manteiga de garrafa.',
    ],
    [
      'Panelinha Merak',
      110,
      'Serve 2 a 3 pessoas. Mix de linguiça caipira e carne serenada com arroz cremoso, milho, azeitona. Finalizado com queijo muçarela e banana da terra.',
    ],
    [
      'Panelinha de Fraldinha Desfiada com Crispy de Couve',
      110,
      'Serve 2 a 3 pessoas. Finalizada com queijo coalho.',
    ],
    [
      'Panelinha de Carne de Sol',
      100,
      'Serve 2 a 3 pessoas. Carne de sol desfiada com arroz cremoso com mix de queijos, milho, azeitona e banana da terra grelhada.',
    ],
    [
      'Parmegiana Merak',
      200,
      'Serve 3 a 4 pessoas. 600g de filé mignon empanado e frito, finalizado com molho de tomate da casa e queijo muçarela. Acompanha arroz branco e fritas.',
    ],
    [
      'Parmegiana ao Molho de Camarões',
      260,
      '600g de filé mignon empanado e frito, finalizado com molho de tomate, catupiry, muçarela e camarões. Acompanha arroz de brócolis e fritas.',
    ],
    [
      'Filé Mignon Merak',
      200,
      'Serve 2 a 3 pessoas. 600g de medalhão de filé mignon grelhado, arroz à piamontese, legumes sauté e batatas rústicas. Finalizado com molho roti.',
    ],
    [
      'Camarão Internacional',
      189,
      'Serve 2 a 3 pessoas. Arroz cremoso servido com camarão, ervilha, presunto e tomate confit. Finalizado com queijo muçarela gratinado e batata palha.',
    ],
    ['Bobó de Camarão', 150, '400g de bobó de camarão. Acompanha arroz de coco e farofa de dendê.'],
  ],
  sobremesas: [
    ['Pudim', 30, 'Feito na casa, servido com calda de caramelo.'],
    [
      'Cheesecake',
      35,
      'Escolha 1 opção: doce de leite e paçoca, creme de Nutella ou geleia de frutas vermelhas.',
    ],
    [
      'ChocoLovers',
      35,
      'Torta mousse bem chocolatuda: base de brownie meio amargo, mousse de chocolate ao leite, mousse de chocolate meio amargo e ganache de chocolate.',
    ],
    ['Panqueca de Nutella', 35, 'Panqueca recheada com Nutella e morangos frescos.'],
    [
      'Submarino Gâteau',
      35,
      'Petit gâteau, chocolate quente, licor de alfajor artesanal, chantilly e raspas de chocolate.',
    ],
  ],
  drinks: [
    // Sugestão da Casa — R$ 40
    ...[
      ['Fitzgerald', 'Gin Tanqueray, limão siciliano, açúcar e Angostura.'],
      ['Moscow Mule', 'Vodka, xarope de gengibre, limão e espuma artesanal de gengibre.'],
      ['Negroni', 'Vermouth, Campari e gin.'],
      [
        'Old Fashioned',
        'Whisky bourbon, Angostura orange Bitters, açúcar e defumação com lascas de macieira.',
      ],
      ['Whisky Sour', 'Old Parr, xarope simples, limão e clara.'],
      ['Maracujack', "Jack Daniel's, maracujá e xarope de açúcar."],
      ['Aperol Spritz', 'Aperol, espumante, água com gás e laranja.'],
      ['Cosmopolitan', 'Vodka, licor de laranja, grenadine e toque de laranja.'],
      ['Gin Tropical', 'Gin Tanqueray, morango, maracujá, laranja e Red Bull tropical.'],
      ['43 Fresh Tônica', 'Licor 43, tangerina, limão, água tônica e gelo.'],
      ['Aperol Tropical', 'Aperol, espumante brut, laranja Bahia, maracujá e água com gás.'],
      [
        'Aperol Pineapple Margarita',
        'Aperol, tequila prata, suco de abacaxi, limão, xarope de agave e gelo.',
      ],
      ['Maracoco Passion', 'Licor de coco, polpa de maracujá e gelo de água de coco.'],
      ['Passion Wine', 'Vodka, polpa de maracujá, leite condensado, vinho tinto seco e espuma de gengibre.'],
      ['43 Sunset', 'Licor 43, maracujá, limão siciliano, espuma cítrica e água com gás.'],
      ['Paçoca Ice', 'Cachaça, paçoca, leite de coco e leite condensado.'],
      [
        'Cocktail Avelã',
        'Rum, creme de leite, licor de avelã, geleia de frutas vermelhas e espuma artesanal de frutas vermelhas.',
      ],
    ].map(([n, d]) => [n, 40, d]),
    // Drinks Tradicionais — R$ 36
    ...[
      ['Mojito', 'Rum, limão, açúcar, hortelã e água com gás.'],
      ['Sex on the Beach', 'Vodka, suco de laranja, suco de pêssego e grenadine.'],
      ['Limoncello Spritz', 'Limoncello, açúcar e espumante.'],
      ['Mai Tai', 'Rum envelhecido, rum branco, limão, licor de laranja, toque de amêndoas e açúcar.'],
      ['Emerald', 'Gin Tanqueray, kiwi e limoneto.'],
      ['Long Island Iced Tea', 'Vodka, tequila, gin, rum, cointreau, limão e coca.'],
      ['Gin Melancita', 'Gin Tanqueray, melancia e energético.'],
      ['Peach Belline', 'Pêssego, limão siciliano, espumante brut e cranberry.'],
      ['Ballena Blanc Berry', 'Ballena Rosé, framboesa macerada e leve toque cítrico.'],
      ['Vanilla 43 Royale', 'Licor 43, baunilha e espumante brut.'],
      ['Campari Citrus', 'Campari, limão siciliano e água com gás.'],
      [
        'Gin Tônica',
        'Gin Tanqueray e água tônica. Sabores: laranja, limão siciliano, morango, pitaya, tangerina e kiwi.',
      ],
      ['Kiwi Blue', 'Vodka, kiwi macerado, Blue Curaçao, Sprite e gelo.'],
      ['New York Sour', "Jack Daniel's, limão, açúcar, clara e vinho tinto seco."],
      ['Cuba Libre', 'Rum, limão e coca.'],
      [
        'Expresso Martini',
        'Vodka, licor artesanal de café, café expresso, marshmallow tostado e chocolate em pó.',
      ],
      ['Piña Colada', 'Rum branco, leite de coco, abacaxi, leite condensado e gelo batido.'],
      ['Dry Martini', 'Vermute dry, gin e azeitona.'],
      [
        'Solaris Tropical',
        'Aperol, xarope de tangerina, energético tropical, laranja Bahia, hortelã e gelo.',
      ],
    ].map(([n, d]) => [n, 36, d]),
    // Autorais — R$ 44
    ...[
      ['Margarita Blue Hawaiian', 'Tequila, limão, triple sec, curaçau blue, abacaxi e leite de coco.'],
      ['O Céu é o Limite', 'Gin Tanqueray, pitaya, limão, açúcar e espuma artesanal de maracujá.'],
      ['Café Forte', 'Café expresso, vodka, leite de coco, açúcar e espuma artesanal de coco.'],
      ['Sensação', 'Ballena, tequila, morango, abacaxi e açúcar.'],
      ['Tequila na Veia', 'Tequila prata, cranberry, limão e Schweppes citrus.'],
      ['Cowntry Jack', "Jack Daniel's, xarope da casa com especiarias, limão e coca."],
      ['43 Tropical', 'Licor 43, limão siciliano e energético.'],
      ['Pink Lady', 'Gin, grenadine, limão e clara de ovo.'],
      ['Sol de Fogo', 'Tequila prata, maracujá, xarope de gengibre, mel e espuma artesanal de gengibre.'],
      ['Velvet 43', 'Licor 43 Chocolate, café, vodka, espuma cremosa e raspas de chocolate.'],
      ['Kiwi Dragon', 'Vodka, kiwi, pitaya macerada e limão siciliano.'],
    ].map(([n, d]) => [n, 44, d]),
    [
      'Clericot (para compartilhar)',
      99,
      'Drink super refrescante à base de espumante, maçã, abacaxi, morango, uva, kiwi, gelo e água tônica.',
    ],
    [
      'Jardim Merak (para compartilhar)',
      99,
      'Blend exclusivo de rum gold, tequila prata e gin com infusão de frutas tropicais e especiarias, hortelã, maracujá, abacaxi, água de coco e bitters.',
    ],
    // Caipirinhas e Caipiroskas — R$ 34
    ...[
      'Limão Tradicional',
      'Framboesa com Uva Verde',
      'Três Limões e Rapadura',
      'Maracujá com Cupuaçu',
      'Morango com Gengibre',
      'Açaí com Banana (Frozen)',
      'Melancia com Abacaxi (Frozen)',
      'Amora com Coco',
      'Queimado',
      'Caju com Hortelã',
      'Limão Siciliano com Mel',
      'Maracujá com Paçoca',
      'Kiwi com Limão',
      'Cajazinha com Rapadura',
      'Tamarindo com Rapadura',
      'Tamarindo com Maracujá',
      'Onça Pintada',
    ].map((s) => [`Caipirinha/Caipiroska ${s}`, 34, 'Com cachaça ou vodka.']),
  ],
  'sem-alcool': [
    [
      'Citrus Garden',
      36,
      'Xarope artesanal de tangerina com manjericão e açúcar, tangerina fresca e água tônica.',
    ],
    [
      'Maracujá Spritz',
      36,
      'Suco natural de maracujá, xarope artesanal, água com gás e hortelã fresca. Finalização com zest de limão siciliano.',
    ],
    ['Cupuaçu Siciliano', 36, 'Cupuaçu, limão siciliano, baunilha, água tônica e gelo.'],
    ['Abacaxi Coco Fresh', 36, 'Abacaxi, leite de coco, hortelã, limão e água com gás.'],
    ['Tamarindo Bahia', 36, 'Tamarindo, laranja Bahia, limão, canela e água com gás.'],
    ['Fake Beer', 36, 'Maracujá, cupuaçu, limão, xarope simples e espuma artesanal de gengibre.'],
    ['Ruby Tonic', 36, 'Frutas vermelhas, limão siciliano e água tônica.'],
    [
      'Soda Italiana',
      36,
      'Água com gás e xarope. Sabores: cranberry, morango, maçã verde, tangerina e limão siciliano.',
    ],
    ['Morango Basil Smash', 36, 'Morango, limão Tahiti, manjericão, xarope artesanal, água com gás e gelo.'],
    ['Tamarindo & Maracujá', 36, 'Tamarindo, maracujá fresco, mel, limão Tahiti, água com gás e gelo.'],
    ['Ice Refresher', 36, 'Uva verde, hibisco, água de coco e limão.'],
    ['Hibisco Fresh', 36, 'Xarope artesanal de hibisco com canela, limão siciliano e Schweppes citrus.'],
    ['Água sem Gás', 7, ''],
    ['Água com Gás', 8, ''],
    ['Água de Coco', 16, ''],
    ['H2OH! Limoneto', 9.9, ''],
    ['Red Bull', 20, 'Tradicional, Melancia, Amora, Melão ou Tropical.'],
    [
      'Refrigerante Lata',
      9.9,
      'Coca-Cola, Coca-Cola Zero, Guaraná, Guaraná Zero, Sprite, Soda, Água Tônica, Água Tônica Zero, Schweppes Citrus.',
    ],
    [
      'Sucos Especiais',
      25,
      'Morango com Maracujá, Morango com Laranja, Acerola com Laranja, Maracujá com Cupuaçu, Limonada Suíça (com leite condensado).',
    ],
    ['Sucos Naturais', 20, 'Cupuaçu, Acerola, Laranja, Maracujá, Limão, Abacaxi, Abacaxi com Hortelã, Caju.'],
    ['Cremes', 30, 'Maracujá, Morango, Cupuaçu, Acerola.'],
    ['Limonada Alemã', 30, 'Manga, limão e leite condensado.'],
  ],
  cervejas: [
    ['Chopp Brahma', 16, 'Happy Hour: metade do preço de seg a sex e domingo, 16h às 20h.'],
    ['Cozumel (chopp Brahma)', 20, ''],
    ['Preparo de Cozumel', 10, ''],
    ['Heineken 600ml', 20, ''],
    ['Original 600ml', 18, ''],
    ['Corona 600ml', 22, ''],
    ['Corona 330ml', 15, ''],
    ['Heineken 330ml', 14, ''],
    ['Corona Cero 330ml', 13.9, ''],
    ['Heineken Zero 330ml', 12.9, ''],
    ['Stella Pure Gold 330ml', 18, 'Sem glúten.'],
    ['Stella Pure Gold 600ml', 25, 'Sem glúten.'],
    ['Michelob Ultra 330ml', 15, ''],
    ['Amstel Ultra', 16, 'Sem glúten.'],
    ['Baden Baden Cristal 600ml', 30, 'Cerveja especial.'],
    ['Baden Baden Golden 600ml', 30, 'Cerveja especial.'],
    ['Weihenstephaner Trigo', 30, 'Cerveja especial.'],
  ],
  destilados: [
    ["Dose Buchanan's 12", 29, ''],
    ['Dose Red Label', 25, ''],
    ["Dose Jack Daniel's", 29, ''],
    ['Dose Black Label', 29, ''],
    ['Dose Old Parr', 29, ''],
    ['Balde com Gelo de Água de Coco', 29, ''],
    ['Garrafa Red Label 8 anos', 260, ''],
    ['Garrafa Black Label 12 anos', 350, ''],
    ['Garrafa Old Parr 12 anos', 360, ''],
    ["Garrafa Buchanan's 12 anos", 360, ''],
    ["Garrafa Jack Daniel's", 350, ''],
    ['Garrafa Gold Label', 500, ''],
    ['Garrafa Blue Label', 2000, ''],
    ['Garrafa Chivas 18 anos', 800, ''],
    ['Garrafa Royal Salute 21 anos', 1900, ''],
    ['Garrafa Macallan 12 anos', 1590, ''],
    ['Dose Absolut', 26, ''],
    ['Dose Gin Tanqueray', 29, ''],
    ['Garrafa Ciroc', 380, ''],
    ['Garrafa Absolut', 300, ''],
    ['Garrafa Grey Goose', 380, ''],
    ['Combo Absolut', 330, 'Garrafa + 5 energéticos Red Bull.'],
    ['Combo Gin Tanqueray', 370, 'Garrafa + 5 energéticos Red Bull (com mix de frutas).'],
    ['Combo Beefeater', 350, 'Garrafa + 5 energéticos Red Bull (com mix de frutas).'],
    ['Combo Grey Goose', 425, 'Garrafa + 5 energéticos Red Bull.'],
    ['Mix de Frutas', 40, 'Adicional para combos.'],
    ['Dose Tequila Ouro', 28, ''],
    ['Campari + Shot Laranja', 30, ''],
    ['Dose Cachaça Envelhecida', 20, ''],
    ['Dose Licor Cointreau', 20, ''],
    ['Dose Licor 43 Tradicional/Chocolate', 25, ''],
    ['Dose Licor Ballena', 25, ''],
  ],
  vinhos: [
    ['El Enemigo', 380, 'Argentina / Tinto uva Malbec e Branco uva Chardonnay.'],
    ['DV Catena', 350, 'Argentina / Tinto uva Malbec.'],
    ['Alma Negra', 300, 'Argentina / Tinto uva Malbec, Bonarda e Syrah.'],
    ['Angélica Zapata', 400, 'Argentina, Mendoza / Tinto uva Malbec.'],
    ['Cordero con Piel de Lobo', 170, 'Argentina, Mendoza / Tinto uva Malbec e Branco uva Chardonnay.'],
    ['EA', 170, 'Argentina / Tinto uva Malbec, Bonarda e Syrah.'],
    ['Dom Luciano', 150, 'Portugal / Tinto Tempranillo.'],
    ['Toro de Piedra Gran Reserva', 200, 'Chile / Tinto uva Cabernet Sauvignon, Syrah.'],
    ['Júlia Florista', 170, 'Portugal / Tinto blend de uvas.'],
    ['Porta 6', 170, 'Portugal / Tinto uva Roriz, Castelão e Touriga.'],
    ['Casal Garcia', 170, 'Portugal / Tinto blend de uvas.'],
    ['Latitud 33 – Paralelo de Terroirs', 170, 'Argentina / Tinto Malbec e Branco uva Chardonnay.'],
    ['Cartuxa', 400, 'Portugal / Tinto blend de uvas.'],
    ['Rose Piscine', 370, 'França / Rosé blend de uvas.'],
    ['Chandon Brut', 159, 'Espumante.'],
    ['Chandon Rosé', 189, 'Espumante.'],
    ['Chandon Demi Sec', 170, 'Espumante.'],
    ['Moët Brut', 750, 'Champagne.'],
    ['Casa Perini Moscatel', 140, 'Espumante.'],
    ['Veuve Clicquot Brut', 600, 'Champagne.'],
  ],
};

const gerarId = (texto) =>
  texto
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

const caminhoFoto = (nome) => `/img/cardapio/${nome}.webp`;

const PRODUTOS = Object.entries(ITENS).flatMap(([categoria, itens]) =>
  itens.map(([nome, preco, descricao = '', destaque = false]) => ({
    id: `${categoria}-${gerarId(nome)}`,
    categoria,
    nome,
    preco,
    descricao,
    destaque,
    imagem: caminhoFoto(FOTO_ITEM[nome] ?? FOTO_CATEGORIA[categoria]),
  })),
);

export const DESTAQUES = PRODUTOS.filter((produto) => produto.destaque);

export const fotoDaCategoria = (categoria) => caminhoFoto(FOTO_CATEGORIA[categoria]);

export const produtosDaCategoria = (categoria) =>
  PRODUTOS.filter((produto) => produto.categoria === categoria);

export const buscarProduto = (id) => PRODUTOS.find((produto) => produto.id === id);
