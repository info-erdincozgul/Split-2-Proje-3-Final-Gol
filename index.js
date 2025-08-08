// import fifaData from "./fifa.js"; // import edilmiş dosya

const finallerdekiGolSayilari = (macVerileri) => {
  const toplamGol = {};
  const finalVerileri = macVerileri.filter((veri) => veri['Stage'] === 'Final');
  finalVerileri.forEach((eleman) => {
    if (!toplamGol[eleman['Home Team Name']]) {
      toplamGol[eleman['Home Team Name']] = 0;
    }
    toplamGol[eleman['Home Team Name']] += eleman['Home Team Goals'];
  });
  finalVerileri.forEach((eleman) => {
    if (!toplamGol[eleman['Away Team Name']]) {
      toplamGol[eleman['Away Team Name']] = 0;
    }
    toplamGol[eleman['Away Team Name']] += eleman['Away Team Goals'];
  });

  return toplamGol;
};

// // Fonksiyonu FIFA verileriyle çağırın
// const finalGolleri = finallerdekiGolSayilari(fifaData);

// // Sonucu konsola yazdırın
// console.log("FIFA Dünya Kupası Finallerindeki Takım Golleri:", finalGolleri);