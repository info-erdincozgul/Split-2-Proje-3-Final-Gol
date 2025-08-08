# FIFA Dünya Kupası Finalleri Gol Analizi
## Proje Hakkında
Bu JavaScript projesi, FIFA Dünya Kupası maç verileri içerisinden sadece "Final" aşamasındaki maçları filtreleyerek, her takımın finallerde attığı toplam gol sayısını hesaplar. Geriye, her takımın adını ve finallerdeki toplam gol sayısını içeren bir nesne döndürür.
## Nasıl Çalıştırılır?
Bu gol analizi projesini kullanmak için aşağıdaki adımları izleyin:
1. Bu projeyi bilgisayarınıza indirin veya kopyalayın.
2. Projenin içinde index.js (fonksiyonun olduğu dosya) ve fifa.js (FIFA verilerinin olduğu dosya) adında iki dosya olduğundan emin olun.
3. index.js dosyasını bir metin düzenleyici (örneğin, VS Code) ile açın. fifa.js dosyasındaki fifaData dizisini bu fonksiyonun kullanabileceği şekilde import edin veya aynı dosyaya kopyalayın.
    ```
    JavaScript
    import fifaData from "./fifa.js";
    
    // Fonksiyonu FIFA verileriyle çağırın
    const finalGolleri = finallerdekiGolSayilari(fifaData);

    // Sonucu konsola yazdırın
    console.log("FIFA Dünya Kupası Finallerindeki Takım Golleri:", finalGolleri);
    ```
## Kodu çalıştırmak için:
    Node.js ile: Bilgisayarınızda Node.js yüklüyse, dosyanın olduğu klasörde komut istemcisini (CMD veya Terminal) açın ve node finallerdekiGolSayilari.js yazıp Enter'a basın.
Finallerde gol atan her takımın toplam gol sayısı konsola yazdırılacaktır.
## Örnek Çıktı
fifaData kümesinin içeriğine bağlı olarak, aşağıdaki gibi bir çıktı alırsınız (takımlar ve gol sayıları gerçek verilere göre değişir):
    ```
    JavaScript
    FIFA Dünya Kupası Finallerindeki Takım Golleri: {
    'Uruguay': 8,
    'Argentina': 11,
    'Italy': 11,
    'Czechoslovakia': 2,
    'Hungary': 2,
    'Brazil': 11,
    'Sweden': 2,
    'West Germany': 14,
    'England': 4,
    'Peru': 0, // Bu örnekte eğer hiç finalde oynamadıysa veya gol atmadıysa
    'Netherlands': 4,
    'France': 11,
    'Germany': 10,
    // ... diğer takımlar ve golleri
    }
    ```
## Kazanımlar
Bu proje aşağıdaki JavaScript ve veri işleme kavramlarının pratik kullanımını göstermektedir:
* Fonksiyonlar: Belirli bir görevi yerine getiren tekrar kullanılabilir kod blokları oluşturma.
* Dizi Metotları (filter, forEach): Büyük veri kümelerini belirli kriterlere göre daraltma ve üzerinde işlem yapma.
* Nesneler: Verileri anahtar-değer çiftleri halinde düzenleyerek (takım adı: toplam gol) depolama.
* Veri Erişimi ve Manipülasyonu: Nesnelerdeki belirli özelliklere ('Stage', 'Home Team Name', 'Home Team Goals') erişme ve değerlerini güncelleme.
* Mantıksal Operatörler (if (!obj[key])): Bir anahtarın nesnede zaten var olup olmadığını kontrol etme.