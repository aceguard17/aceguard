-- 기존 i.ifh.cc 이미지 URL을 Cloudflare R2 퍼블릭 URL로 일괄 교체
-- 매칭 기준: git HEAD:App.tsx 행사명/항목 ↔ C:\coding\aceguard_images 실제 파일명 (01-01 ~ 06-03)

UPDATE portfolio
SET
  thumbnail_url = CASE
    WHEN thumbnail_url IS NULL THEN NULL
    ELSE
      REPLACE(REPLACE(REPLACE(REPLACE(
      REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(
      REPLACE(REPLACE(REPLACE(
      REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(
      REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(
      REPLACE(REPLACE(REPLACE(
        thumbnail_url,
        'https://i.ifh.cc/o7J6Qd.jpg', 'https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev/01-01-에이스가드-국제정상회의-APEC-본행사-경호.png'),
        'https://i.ifh.cc/ZYRFfT.jpg', 'https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev/01-02-에이스가드-국제정상회의-APEC-SOM1-경호.png'),
        'https://i.ifh.cc/238LvD.jpg', 'https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev/01-03-에이스가드-국제정상회의-APEC-SOM2-경호.jpg'),
        'https://i.ifh.cc/B4KT9V.jpg', 'https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev/01-04-에이스가드-국제정상회의-APEC-SOM3-경호.jpg'),
        'https://i.ifh.cc/Zy95Cb.jpg', 'https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev/02-01-에이스가드-과천축제-행사경호.jpg'),
        'https://i.ifh.cc/LRyCPB.jpg', 'https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev/02-02-에이스가드-광명페스티벌-행사경호.jpg'),
        'https://i.ifh.cc/xv3b9F.jpg', 'https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev/02-03-에이스가드-괴산축제-행사경호.jpg'),
        'https://i.ifh.cc/ZomYzl.jpg', 'https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev/02-04-에이스가드-국악축제-행사경호.jpg'),
        'https://i.ifh.cc/k05okF.jpg', 'https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev/02-05-에이스가드-노원탈축제-행사경호.jpg'),
        'https://i.ifh.cc/x2PzJd.jpg', 'https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev/02-06-에이스가드-안산거리축제-행사경호.jpg'),
        'https://i.ifh.cc/6n1xxW.jpg', 'https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev/02-07-에이스가드-전주가맥축제-행사경호.jpg'),
        'https://i.ifh.cc/SCjkZO.jpg', 'https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev/03-01-에이스가드-부활-콘서트-행사경호.jpg'),
        'https://i.ifh.cc/YRS8vd.jpg', 'https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev/03-02-에이스가드-에일리-콘서트-행사경호.jpg'),
        'https://i.ifh.cc/GBANQ3.jpg', 'https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev/03-03-에이스가드-팬텀싱어-콘서트-행사경호.jpg'),
        'https://i.ifh.cc/R8G6Cr.jpg', 'https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev/04-01-에이스가드-LPGA-선수권대회-행사경호.jpg'),
        'https://i.ifh.cc/yaVd1H.jpg', 'https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev/04-02-에이스가드-새마을금고-열린음악회-행사경호.jpg'),
        'https://i.ifh.cc/GB18QW.jpg', 'https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev/04-03-에이스가드-송가인-팬미팅-행사경호.jpg'),
        'https://i.ifh.cc/Whlht7.jpg', 'https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev/04-04-에이스가드-수원스타필드-오프닝-행사경호.jpg'),
        'https://i.ifh.cc/lHTTmk.jpg', 'https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev/04-05-에이스가드-스포츠-행사경호.jpg'),
        'https://i.ifh.cc/soT5cC.jpg', 'https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev/04-06-에이스가드-신한동해오픈-골프대회-행사경호.jpg'),
        'https://i.ifh.cc/G88KlB.jpg', 'https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev/04-07-에이스가드-인천포럼-행사경호.jpg'),
        'https://i.ifh.cc/W8TAf9.jpg', 'https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev/04-08-에이스가드-전국노래자랑-행사경호.jpg'),
        'https://i.ifh.cc/9QtxF9.jpg', 'https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev/04-09-에이스가드-평창올림픽-행사경호.jpg'),
        'https://i.ifh.cc/naq5nM.jpg', 'https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev/05-01-에이스가드-KICCOF-행사-VIP경호.jpg'),
        'https://i.ifh.cc/A7P7yL.jpg', 'https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev/05-02-에이스가드-LG-주주총회-VIP경호.jpg'),
        'https://i.ifh.cc/AL61Gy.png', 'https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev/05-03-에이스가드-MBN-Y-포럼-VIP경호.png'),
        'https://i.ifh.cc/Os4kQk.jpg', 'https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev/05-04-에이스가드-와인페스타-VIP경호.jpg'),
        'https://i.ifh.cc/twHVjF.jpg', 'https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev/05-05-에이스가드-전시장-박람회-VIP경호.jpg'),
        'https://i.ifh.cc/DdZgpQ.jpg', 'https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev/05-06-에이스가드-주주총회-VIP경호.jpg'),
        'https://i.ifh.cc/wHZw2R.jpg', 'https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev/05-07-에이스가드-한진칼-주주총회-VIP경호.jpg'),
        'https://i.ifh.cc/8m0dBb.jpg', 'https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev/06-01-에이스가드-1대1-전담-신변보호.jpg'),
        'https://i.ifh.cc/5Nf2lq.jpg', 'https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev/06-02-에이스가드-법정동행-신변보호.jpg'),
        'https://i.ifh.cc/S5MpBt.jpg', 'https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev/06-03-에이스가드-시설보안-경호.jpg')
  END,
  gallery_urls = CASE
    WHEN gallery_urls IS NULL THEN NULL
    ELSE
      REPLACE(REPLACE(REPLACE(REPLACE(
      REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(
      REPLACE(REPLACE(REPLACE(
      REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(
      REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(
      REPLACE(REPLACE(REPLACE(
        gallery_urls,
        'https://i.ifh.cc/o7J6Qd.jpg', 'https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev/01-01-에이스가드-국제정상회의-APEC-본행사-경호.png'),
        'https://i.ifh.cc/ZYRFfT.jpg', 'https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev/01-02-에이스가드-국제정상회의-APEC-SOM1-경호.png'),
        'https://i.ifh.cc/238LvD.jpg', 'https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev/01-03-에이스가드-국제정상회의-APEC-SOM2-경호.jpg'),
        'https://i.ifh.cc/B4KT9V.jpg', 'https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev/01-04-에이스가드-국제정상회의-APEC-SOM3-경호.jpg'),
        'https://i.ifh.cc/Zy95Cb.jpg', 'https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev/02-01-에이스가드-과천축제-행사경호.jpg'),
        'https://i.ifh.cc/LRyCPB.jpg', 'https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev/02-02-에이스가드-광명페스티벌-행사경호.jpg'),
        'https://i.ifh.cc/xv3b9F.jpg', 'https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev/02-03-에이스가드-괴산축제-행사경호.jpg'),
        'https://i.ifh.cc/ZomYzl.jpg', 'https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev/02-04-에이스가드-국악축제-행사경호.jpg'),
        'https://i.ifh.cc/k05okF.jpg', 'https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev/02-05-에이스가드-노원탈축제-행사경호.jpg'),
        'https://i.ifh.cc/x2PzJd.jpg', 'https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev/02-06-에이스가드-안산거리축제-행사경호.jpg'),
        'https://i.ifh.cc/6n1xxW.jpg', 'https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev/02-07-에이스가드-전주가맥축제-행사경호.jpg'),
        'https://i.ifh.cc/SCjkZO.jpg', 'https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev/03-01-에이스가드-부활-콘서트-행사경호.jpg'),
        'https://i.ifh.cc/YRS8vd.jpg', 'https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev/03-02-에이스가드-에일리-콘서트-행사경호.jpg'),
        'https://i.ifh.cc/GBANQ3.jpg', 'https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev/03-03-에이스가드-팬텀싱어-콘서트-행사경호.jpg'),
        'https://i.ifh.cc/R8G6Cr.jpg', 'https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev/04-01-에이스가드-LPGA-선수권대회-행사경호.jpg'),
        'https://i.ifh.cc/yaVd1H.jpg', 'https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev/04-02-에이스가드-새마을금고-열린음악회-행사경호.jpg'),
        'https://i.ifh.cc/GB18QW.jpg', 'https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev/04-03-에이스가드-송가인-팬미팅-행사경호.jpg'),
        'https://i.ifh.cc/Whlht7.jpg', 'https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev/04-04-에이스가드-수원스타필드-오프닝-행사경호.jpg'),
        'https://i.ifh.cc/lHTTmk.jpg', 'https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev/04-05-에이스가드-스포츠-행사경호.jpg'),
        'https://i.ifh.cc/soT5cC.jpg', 'https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev/04-06-에이스가드-신한동해오픈-골프대회-행사경호.jpg'),
        'https://i.ifh.cc/G88KlB.jpg', 'https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev/04-07-에이스가드-인천포럼-행사경호.jpg'),
        'https://i.ifh.cc/W8TAf9.jpg', 'https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev/04-08-에이스가드-전국노래자랑-행사경호.jpg'),
        'https://i.ifh.cc/9QtxF9.jpg', 'https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev/04-09-에이스가드-평창올림픽-행사경호.jpg'),
        'https://i.ifh.cc/naq5nM.jpg', 'https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev/05-01-에이스가드-KICCOF-행사-VIP경호.jpg'),
        'https://i.ifh.cc/A7P7yL.jpg', 'https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev/05-02-에이스가드-LG-주주총회-VIP경호.jpg'),
        'https://i.ifh.cc/AL61Gy.png', 'https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev/05-03-에이스가드-MBN-Y-포럼-VIP경호.png'),
        'https://i.ifh.cc/Os4kQk.jpg', 'https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev/05-04-에이스가드-와인페스타-VIP경호.jpg'),
        'https://i.ifh.cc/twHVjF.jpg', 'https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev/05-05-에이스가드-전시장-박람회-VIP경호.jpg'),
        'https://i.ifh.cc/DdZgpQ.jpg', 'https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev/05-06-에이스가드-주주총회-VIP경호.jpg'),
        'https://i.ifh.cc/wHZw2R.jpg', 'https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev/05-07-에이스가드-한진칼-주주총회-VIP경호.jpg'),
        'https://i.ifh.cc/8m0dBb.jpg', 'https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev/06-01-에이스가드-1대1-전담-신변보호.jpg'),
        'https://i.ifh.cc/5Nf2lq.jpg', 'https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev/06-02-에이스가드-법정동행-신변보호.jpg'),
        'https://i.ifh.cc/S5MpBt.jpg', 'https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev/06-03-에이스가드-시설보안-경호.jpg')
  END,
  content = REPLACE(REPLACE(REPLACE(REPLACE(
    REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(
    REPLACE(REPLACE(REPLACE(
    REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(
    REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(
    REPLACE(REPLACE(REPLACE(
      content,
      'https://i.ifh.cc/o7J6Qd.jpg', 'https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev/01-01-에이스가드-국제정상회의-APEC-본행사-경호.png'),
      'https://i.ifh.cc/ZYRFfT.jpg', 'https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev/01-02-에이스가드-국제정상회의-APEC-SOM1-경호.png'),
      'https://i.ifh.cc/238LvD.jpg', 'https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev/01-03-에이스가드-국제정상회의-APEC-SOM2-경호.jpg'),
      'https://i.ifh.cc/B4KT9V.jpg', 'https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev/01-04-에이스가드-국제정상회의-APEC-SOM3-경호.jpg'),
      'https://i.ifh.cc/Zy95Cb.jpg', 'https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev/02-01-에이스가드-과천축제-행사경호.jpg'),
      'https://i.ifh.cc/LRyCPB.jpg', 'https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev/02-02-에이스가드-광명페스티벌-행사경호.jpg'),
      'https://i.ifh.cc/xv3b9F.jpg', 'https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev/02-03-에이스가드-괴산축제-행사경호.jpg'),
      'https://i.ifh.cc/ZomYzl.jpg', 'https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev/02-04-에이스가드-국악축제-행사경호.jpg'),
      'https://i.ifh.cc/k05okF.jpg', 'https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev/02-05-에이스가드-노원탈축제-행사경호.jpg'),
      'https://i.ifh.cc/x2PzJd.jpg', 'https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev/02-06-에이스가드-안산거리축제-행사경호.jpg'),
      'https://i.ifh.cc/6n1xxW.jpg', 'https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev/02-07-에이스가드-전주가맥축제-행사경호.jpg'),
      'https://i.ifh.cc/SCjkZO.jpg', 'https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev/03-01-에이스가드-부활-콘서트-행사경호.jpg'),
      'https://i.ifh.cc/YRS8vd.jpg', 'https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev/03-02-에이스가드-에일리-콘서트-행사경호.jpg'),
      'https://i.ifh.cc/GBANQ3.jpg', 'https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev/03-03-에이스가드-팬텀싱어-콘서트-행사경호.jpg'),
      'https://i.ifh.cc/R8G6Cr.jpg', 'https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev/04-01-에이스가드-LPGA-선수권대회-행사경호.jpg'),
      'https://i.ifh.cc/yaVd1H.jpg', 'https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev/04-02-에이스가드-새마을금고-열린음악회-행사경호.jpg'),
      'https://i.ifh.cc/GB18QW.jpg', 'https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev/04-03-에이스가드-송가인-팬미팅-행사경호.jpg'),
      'https://i.ifh.cc/Whlht7.jpg', 'https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev/04-04-에이스가드-수원스타필드-오프닝-행사경호.jpg'),
      'https://i.ifh.cc/lHTTmk.jpg', 'https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev/04-05-에이스가드-스포츠-행사경호.jpg'),
      'https://i.ifh.cc/soT5cC.jpg', 'https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev/04-06-에이스가드-신한동해오픈-골프대회-행사경호.jpg'),
      'https://i.ifh.cc/G88KlB.jpg', 'https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev/04-07-에이스가드-인천포럼-행사경호.jpg'),
      'https://i.ifh.cc/W8TAf9.jpg', 'https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev/04-08-에이스가드-전국노래자랑-행사경호.jpg'),
      'https://i.ifh.cc/9QtxF9.jpg', 'https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev/04-09-에이스가드-평창올림픽-행사경호.jpg'),
      'https://i.ifh.cc/naq5nM.jpg', 'https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev/05-01-에이스가드-KICCOF-행사-VIP경호.jpg'),
      'https://i.ifh.cc/A7P7yL.jpg', 'https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev/05-02-에이스가드-LG-주주총회-VIP경호.jpg'),
      'https://i.ifh.cc/AL61Gy.png', 'https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev/05-03-에이스가드-MBN-Y-포럼-VIP경호.png'),
      'https://i.ifh.cc/Os4kQk.jpg', 'https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev/05-04-에이스가드-와인페스타-VIP경호.jpg'),
      'https://i.ifh.cc/twHVjF.jpg', 'https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev/05-05-에이스가드-전시장-박람회-VIP경호.jpg'),
      'https://i.ifh.cc/DdZgpQ.jpg', 'https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev/05-06-에이스가드-주주총회-VIP경호.jpg'),
      'https://i.ifh.cc/wHZw2R.jpg', 'https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev/05-07-에이스가드-한진칼-주주총회-VIP경호.jpg'),
      'https://i.ifh.cc/8m0dBb.jpg', 'https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev/06-01-에이스가드-1대1-전담-신변보호.jpg'),
      'https://i.ifh.cc/5Nf2lq.jpg', 'https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev/06-02-에이스가드-법정동행-신변보호.jpg'),
      'https://i.ifh.cc/S5MpBt.jpg', 'https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev/06-03-에이스가드-시설보안-경호.jpg'),
  updated_at = datetime('now', '+9 hours')
WHERE thumbnail_url LIKE '%i.ifh.cc%'
   OR gallery_urls LIKE '%i.ifh.cc%'
   OR content LIKE '%i.ifh.cc%';

UPDATE columns
SET
  image_url = CASE
    WHEN image_url IS NULL THEN NULL
    ELSE
      REPLACE(REPLACE(REPLACE(REPLACE(
      REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(
      REPLACE(REPLACE(REPLACE(
      REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(
      REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(
      REPLACE(REPLACE(REPLACE(
        image_url,
        'https://i.ifh.cc/o7J6Qd.jpg', 'https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev/01-01-에이스가드-국제정상회의-APEC-본행사-경호.png'),
        'https://i.ifh.cc/ZYRFfT.jpg', 'https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev/01-02-에이스가드-국제정상회의-APEC-SOM1-경호.png'),
        'https://i.ifh.cc/238LvD.jpg', 'https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev/01-03-에이스가드-국제정상회의-APEC-SOM2-경호.jpg'),
        'https://i.ifh.cc/B4KT9V.jpg', 'https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev/01-04-에이스가드-국제정상회의-APEC-SOM3-경호.jpg'),
        'https://i.ifh.cc/Zy95Cb.jpg', 'https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev/02-01-에이스가드-과천축제-행사경호.jpg'),
        'https://i.ifh.cc/LRyCPB.jpg', 'https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev/02-02-에이스가드-광명페스티벌-행사경호.jpg'),
        'https://i.ifh.cc/xv3b9F.jpg', 'https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev/02-03-에이스가드-괴산축제-행사경호.jpg'),
        'https://i.ifh.cc/ZomYzl.jpg', 'https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev/02-04-에이스가드-국악축제-행사경호.jpg'),
        'https://i.ifh.cc/k05okF.jpg', 'https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev/02-05-에이스가드-노원탈축제-행사경호.jpg'),
        'https://i.ifh.cc/x2PzJd.jpg', 'https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev/02-06-에이스가드-안산거리축제-행사경호.jpg'),
        'https://i.ifh.cc/6n1xxW.jpg', 'https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev/02-07-에이스가드-전주가맥축제-행사경호.jpg'),
        'https://i.ifh.cc/SCjkZO.jpg', 'https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev/03-01-에이스가드-부활-콘서트-행사경호.jpg'),
        'https://i.ifh.cc/YRS8vd.jpg', 'https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev/03-02-에이스가드-에일리-콘서트-행사경호.jpg'),
        'https://i.ifh.cc/GBANQ3.jpg', 'https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev/03-03-에이스가드-팬텀싱어-콘서트-행사경호.jpg'),
        'https://i.ifh.cc/R8G6Cr.jpg', 'https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev/04-01-에이스가드-LPGA-선수권대회-행사경호.jpg'),
        'https://i.ifh.cc/yaVd1H.jpg', 'https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev/04-02-에이스가드-새마을금고-열린음악회-행사경호.jpg'),
        'https://i.ifh.cc/GB18QW.jpg', 'https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev/04-03-에이스가드-송가인-팬미팅-행사경호.jpg'),
        'https://i.ifh.cc/Whlht7.jpg', 'https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev/04-04-에이스가드-수원스타필드-오프닝-행사경호.jpg'),
        'https://i.ifh.cc/lHTTmk.jpg', 'https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev/04-05-에이스가드-스포츠-행사경호.jpg'),
        'https://i.ifh.cc/soT5cC.jpg', 'https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev/04-06-에이스가드-신한동해오픈-골프대회-행사경호.jpg'),
        'https://i.ifh.cc/G88KlB.jpg', 'https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev/04-07-에이스가드-인천포럼-행사경호.jpg'),
        'https://i.ifh.cc/W8TAf9.jpg', 'https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev/04-08-에이스가드-전국노래자랑-행사경호.jpg'),
        'https://i.ifh.cc/9QtxF9.jpg', 'https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev/04-09-에이스가드-평창올림픽-행사경호.jpg'),
        'https://i.ifh.cc/naq5nM.jpg', 'https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev/05-01-에이스가드-KICCOF-행사-VIP경호.jpg'),
        'https://i.ifh.cc/A7P7yL.jpg', 'https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev/05-02-에이스가드-LG-주주총회-VIP경호.jpg'),
        'https://i.ifh.cc/AL61Gy.png', 'https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev/05-03-에이스가드-MBN-Y-포럼-VIP경호.png'),
        'https://i.ifh.cc/Os4kQk.jpg', 'https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev/05-04-에이스가드-와인페스타-VIP경호.jpg'),
        'https://i.ifh.cc/twHVjF.jpg', 'https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev/05-05-에이스가드-전시장-박람회-VIP경호.jpg'),
        'https://i.ifh.cc/DdZgpQ.jpg', 'https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev/05-06-에이스가드-주주총회-VIP경호.jpg'),
        'https://i.ifh.cc/wHZw2R.jpg', 'https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev/05-07-에이스가드-한진칼-주주총회-VIP경호.jpg'),
        'https://i.ifh.cc/8m0dBb.jpg', 'https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev/06-01-에이스가드-1대1-전담-신변보호.jpg'),
        'https://i.ifh.cc/5Nf2lq.jpg', 'https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev/06-02-에이스가드-법정동행-신변보호.jpg'),
        'https://i.ifh.cc/S5MpBt.jpg', 'https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev/06-03-에이스가드-시설보안-경호.jpg')
  END,
  content = REPLACE(REPLACE(REPLACE(REPLACE(
    REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(
    REPLACE(REPLACE(REPLACE(
    REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(
    REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(
    REPLACE(REPLACE(REPLACE(
      content,
      'https://i.ifh.cc/o7J6Qd.jpg', 'https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev/01-01-에이스가드-국제정상회의-APEC-본행사-경호.png'),
      'https://i.ifh.cc/ZYRFfT.jpg', 'https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev/01-02-에이스가드-국제정상회의-APEC-SOM1-경호.png'),
      'https://i.ifh.cc/238LvD.jpg', 'https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev/01-03-에이스가드-국제정상회의-APEC-SOM2-경호.jpg'),
      'https://i.ifh.cc/B4KT9V.jpg', 'https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev/01-04-에이스가드-국제정상회의-APEC-SOM3-경호.jpg'),
      'https://i.ifh.cc/Zy95Cb.jpg', 'https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev/02-01-에이스가드-과천축제-행사경호.jpg'),
      'https://i.ifh.cc/LRyCPB.jpg', 'https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev/02-02-에이스가드-광명페스티벌-행사경호.jpg'),
      'https://i.ifh.cc/xv3b9F.jpg', 'https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev/02-03-에이스가드-괴산축제-행사경호.jpg'),
      'https://i.ifh.cc/ZomYzl.jpg', 'https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev/02-04-에이스가드-국악축제-행사경호.jpg'),
      'https://i.ifh.cc/k05okF.jpg', 'https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev/02-05-에이스가드-노원탈축제-행사경호.jpg'),
      'https://i.ifh.cc/x2PzJd.jpg', 'https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev/02-06-에이스가드-안산거리축제-행사경호.jpg'),
      'https://i.ifh.cc/6n1xxW.jpg', 'https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev/02-07-에이스가드-전주가맥축제-행사경호.jpg'),
      'https://i.ifh.cc/SCjkZO.jpg', 'https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev/03-01-에이스가드-부활-콘서트-행사경호.jpg'),
      'https://i.ifh.cc/YRS8vd.jpg', 'https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev/03-02-에이스가드-에일리-콘서트-행사경호.jpg'),
      'https://i.ifh.cc/GBANQ3.jpg', 'https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev/03-03-에이스가드-팬텀싱어-콘서트-행사경호.jpg'),
      'https://i.ifh.cc/R8G6Cr.jpg', 'https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev/04-01-에이스가드-LPGA-선수권대회-행사경호.jpg'),
      'https://i.ifh.cc/yaVd1H.jpg', 'https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev/04-02-에이스가드-새마을금고-열린음악회-행사경호.jpg'),
      'https://i.ifh.cc/GB18QW.jpg', 'https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev/04-03-에이스가드-송가인-팬미팅-행사경호.jpg'),
      'https://i.ifh.cc/Whlht7.jpg', 'https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev/04-04-에이스가드-수원스타필드-오프닝-행사경호.jpg'),
      'https://i.ifh.cc/lHTTmk.jpg', 'https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev/04-05-에이스가드-스포츠-행사경호.jpg'),
      'https://i.ifh.cc/soT5cC.jpg', 'https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev/04-06-에이스가드-신한동해오픈-골프대회-행사경호.jpg'),
      'https://i.ifh.cc/G88KlB.jpg', 'https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev/04-07-에이스가드-인천포럼-행사경호.jpg'),
      'https://i.ifh.cc/W8TAf9.jpg', 'https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev/04-08-에이스가드-전국노래자랑-행사경호.jpg'),
      'https://i.ifh.cc/9QtxF9.jpg', 'https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev/04-09-에이스가드-평창올림픽-행사경호.jpg'),
      'https://i.ifh.cc/naq5nM.jpg', 'https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev/05-01-에이스가드-KICCOF-행사-VIP경호.jpg'),
      'https://i.ifh.cc/A7P7yL.jpg', 'https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev/05-02-에이스가드-LG-주주총회-VIP경호.jpg'),
      'https://i.ifh.cc/AL61Gy.png', 'https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev/05-03-에이스가드-MBN-Y-포럼-VIP경호.png'),
      'https://i.ifh.cc/Os4kQk.jpg', 'https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev/05-04-에이스가드-와인페스타-VIP경호.jpg'),
      'https://i.ifh.cc/twHVjF.jpg', 'https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev/05-05-에이스가드-전시장-박람회-VIP경호.jpg'),
      'https://i.ifh.cc/DdZgpQ.jpg', 'https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev/05-06-에이스가드-주주총회-VIP경호.jpg'),
      'https://i.ifh.cc/wHZw2R.jpg', 'https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev/05-07-에이스가드-한진칼-주주총회-VIP경호.jpg'),
      'https://i.ifh.cc/8m0dBb.jpg', 'https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev/06-01-에이스가드-1대1-전담-신변보호.jpg'),
      'https://i.ifh.cc/5Nf2lq.jpg', 'https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev/06-02-에이스가드-법정동행-신변보호.jpg'),
      'https://i.ifh.cc/S5MpBt.jpg', 'https://pub-a11c239c13454aadbe0f2923d4dfeeb4.r2.dev/06-03-에이스가드-시설보안-경호.jpg'),
  updated_at = datetime('now', '+9 hours')
WHERE image_url LIKE '%i.ifh.cc%'
   OR content LIKE '%i.ifh.cc%';
