/**
 * Bildwelt der Website (Unsplash-Lizenz, frei nutzbar).
 * Eigene Fotos: Datei in /public/images ablegen und hier den Pfad
 * eintragen, z. B. hero: "/images/hero.jpg".
 */
export const photos = {
  /* Menschen & Arbeitsplatz */
  hero: "photo-1551434678-e076c223a692",
  devTeam: "photo-1758873268745-dd2cf0d677b5",
  devMonitors: "photo-1779896412277-c4fd15c7a89c",
  presenting: "photo-1787647560683-0e4b037ea9d6",
  headset: "photo-1598970434795-0c54fe7c0648",
  consultation: "photo-1616587224026-668840f26916",
  meetingRound: "photo-1565728744382-61accd4aa148",
  meetingDuo: "photo-1551836022-d5d88e9218df",
  teamTable: "photo-1542744173-8e7e53415bb0",
  contract: "photo-1758518731462-d091b0b4ed0d",
  team: "photo-1522071820081-009f0129c71c",
  workshop: "photo-1758691736872-61a1f75fe2d5",
  office: "photo-1559136555-9303baea8ebd",
  /* Code & Web */
  laptopCode: "photo-1498050108023-c5249f4df085",
  laptopCodeDark: "photo-1587620962725-abab7fe55159",
  codeNeon: "photo-1759661990336-51bd4b951fea",
  code: "photo-1607799279861-4dd421887fb3",
  codeDesk: "photo-1618477388954-7852f32655ec",
  webDesk: "photo-1499951360447-b19be8fe80f5",
  webScreens: "photo-1559028012-481c04fa702d",
  productScreens: "photo-1547658719-da2b51169166",
  analytics: "photo-1460925895917-afdab827c52f",
  analyticsDark: "photo-1551288049-bebda4e38f71",
  /* Apps */
  mobileApp: "photo-1551650975-87deedd944c3",
  appDesign: "photo-1618761714954-0b8cd0026356",
  phoneDesk: "photo-1773332611514-238856b76198",
  /* Infrastruktur & Sicherheit */
  serverRack: "photo-1558494949-ef010cbdcc31",
  dataCenter: "photo-1580106815433-a5b1d1d53d85",
  serverAisle: "photo-1584169417032-d34e8d805e8b",
  serverWalk: "photo-1573164713988-8665fc963095",
  technician: "photo-1785682117028-6fcf2c0b515b",
  network: "photo-1544197150-b99a580bb7a8",
  switchCables: "photo-1780034766228-3fd70d9463c3",
  securityLock: "photo-1614064641938-3bbee52942c7",
  securityLaptop: "photo-1590065707046-4fde65275b2e",
  /* Webshop-Beispiel */
  shopWine: "photo-1610631787813-9eeb1a2386cc",
  shopWine2: "photo-1592119748016-a61c40a44320",
  shopGlass: "photo-1553361371-9b22f78e8b1d",
  shopShelf: "photo-1578911373434-0cb395d2cbfb",
  /* Referenzen (Screenshots der Kundenwebsites) */
  refVierkorken: "/images/references/vierkorken.jpg",
  refMetallwerk: "/images/references/metallwerk.jpg",
  refKaeserei: "/images/references/kaeserei.jpg",
  refCleanflow: "/images/references/cleanflow.jpg",
  /* Region Seengen / Hallwilersee */
  hallwilLake: "photo-1663698658185-7d700e08f6e9",
  hallwilSwan: "photo-1589442372132-7275b61ad4ca",
  lenzburgCastle: "photo-1753960062712-71afb3c7e9f6",
} as const;

export type PhotoKey = keyof typeof photos;
