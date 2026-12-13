-- 시공사례 지역에 서울·경기·인천 추가 (기존 '그 외' 사례 분류)
UPDATE posts SET region = 'seoul'    WHERE region IS NULL AND place LIKE '서울%';
UPDATE posts SET region = 'incheon'  WHERE region IS NULL AND place LIKE '인천%';
UPDATE posts SET region = 'gyeonggi' WHERE region IS NULL AND (place LIKE '화성%' OR place LIKE '하남%');
