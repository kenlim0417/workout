'use strict';

const STORAGE_KEY = 'hybrid-training-app-v1';
const DAY = 24 * 60 * 60 * 1000;

const GUIDE_NOTES = {
  pull: { setup:'손잡이를 잡은 뒤 어깨를 으쓱하지 않고 갈비뼈와 골반을 안정시켜요.', breathing:'당길 때 숨을 내쉬고, 팔을 펴며 돌아갈 때 들이마셔요.', tempo:'당기기 1~2초 · 돌아가기 2~3초', finish:'팔꿈치를 무리하게 뒤로 보내지 말고 어깨 앞쪽이 불편해지기 전까지만 움직여요.' },
  row: { setup:'발을 지지하고 몸통을 중립으로 고정해요. 시작할 때 견갑골은 자연스럽게 앞으로 움직일 수 있어요.', breathing:'당길 때 내쉬고, 팔을 뻗으며 들이마셔요.', tempo:'당기기 1~2초 · 늘리기 2~3초', finish:'허리 반동이나 몸통 회전 없이 팔꿈치 경로를 일정하게 유지해요.' },
  press: { setup:'발과 몸통을 안정시키고 손목이 팔꿈치 위에 오도록 맞춰요.', breathing:'밀어 올릴 때 내쉬고, 내릴 때 들이마셔요.', tempo:'밀기 1~2초 · 내리기 2~3초', finish:'어깨·팔꿈치에 통증이 생기면 가동 범위나 중량을 줄이고 통증이 지속되면 중단해요.' },
  raise: { setup:'몸통을 세우고 관절을 잠그지 않은 편안한 시작 자세를 잡아요.', breathing:'들어 올릴 때 내쉬고, 내릴 때 들이마셔요.', tempo:'올리기 1~2초 · 내리기 2~3초', finish:'반동을 쓰기 시작하거나 어깨가 으쓱해지면 중량이 너무 무거울 수 있어요.' },
  curl: { setup:'상완과 몸통을 안정시키고 손목을 중립에 가깝게 유지해요.', breathing:'들어 올릴 때 내쉬고, 내릴 때 들이마셔요.', tempo:'올리기 1~2초 · 내리기 2~3초', finish:'팔꿈치 통증이 있거나 몸통 반동이 커지면 중량을 낮춰요.' },
  squat: { setup:'발 전체가 바닥에 닿도록 서고, 발끝과 무릎이 대체로 같은 방향을 향하게 해요.', breathing:'내려가기 전 복부에 힘을 주고, 올라오며 숨을 내쉬어요.', tempo:'내려가기 2~3초 · 올라오기 의도적으로 빠르게', finish:'현재 무릎 통증이 있다면 통증을 참고 수행하지 말고, 통증 없는 범위와 전문가 평가를 우선해요.' },
  hinge: { setup:'무릎을 살짝 굽히고 엉덩이를 뒤로 보내는 힙힌지부터 연습해요. 허리는 중립을 유지해요.', breathing:'내려가기 전 복부에 힘을 주고, 올라오며 내쉬어요.', tempo:'내려가기 2~3초 · 올라오기 1~2초', finish:'허리가 둥글게 말리거나 무릎·허리에 통증이 생기기 전까지만 가동해요.' },
  core: { setup:'갈비뼈와 골반을 정렬하고, 허리나 목에 힘을 과하게 주지 않아요.', breathing:'숨을 참지 말고 동작 중 짧고 자연스럽게 호흡해요.', tempo:'반동 없이 천천히, 자세를 유지할 수 있는 속도', finish:'허리가 꺾이거나 몸통이 흔들리면 가동 범위를 줄여요.' },
  jump: { setup:'미끄럽지 않은 바닥과 충분한 공간을 확인하고, 낮은 강도부터 시작해요.', breathing:'점프 전 자연스럽게 호흡하고 착지 후 균형을 회복해요.', tempo:'반복 수보다 매회 점프와 착지의 질을 우선해요.', finish:'통증, 불안정감, 착지 소음이나 자세 저하가 나타나면 즉시 종료해요.' },
  fly: { setup:'팔꿈치를 살짝 굽힌 각도로 고정하고 어깨가 편안한 범위에서 시작해요.', breathing:'팔을 모을 때 내쉬고, 벌릴 때 들이마셔요.', tempo:'모으기 1~2초 · 벌리기 2~3초', finish:'팔을 과하게 뒤로 보내 어깨 앞쪽에 부담을 주지 않아요.' }
};
const guide = (muscles, steps, cues, mistakes, visual = 'default') => ({ muscles, steps, cues, mistakes, visual, ...(GUIDE_NOTES[visual] || {}) });

const ROUTINES = {
  upperA: {
    title: '상체 A', subtitle: '등 너비 · 어깨 · 이두',
    exercises: [

      {id:'ua-pullup',name:'풀업',sets:3,reps:'6~12회',rest:150,category:'근력',guide:guide('광배근, 대원근, 이두근',['어깨너비보다 약간 넓게 바를 잡고 매달려.','복부에 힘을 주고 가슴을 바 쪽으로 끌어올려.','반동 없이 팔꿈치를 펴며 천천히 내려와.'],['어깨를 귀에서 멀리 유지','몸통 흔들림 최소화'],['목만 앞으로 빼기','다리 반동 사용'],'pull')},
      {id:'ua-row',name:'체스트 서포티드 덤벨 로우',sets:3,reps:'8~12회',rest:150,category:'근력',guide:guide('광배근, 능형근, 중부 승모근',['벤치를 30~45도로 세우고 가슴을 패드에 붙여 엎드려.','덤벨을 아래로 늘어뜨린 뒤 팔꿈치를 뒤·아래로 당겨.','상체를 고정한 채 천천히 내려.'],['가슴을 벤치에서 떼지 않기','목 중립'],['허리와 몸통을 흔들어 당기기'],'row')},
      {id:'ua-incline',name:'인클라인 덤벨 프레스',sets:3,reps:'8~12회',rest:150,category:'근력',guide:guide('윗가슴, 삼두근, 전면 삼각근',['벤치 각도를 20~30도로 맞춰.','덤벨을 가슴 위에서 시작해 팔꿈치를 사선 아래로 내리고 밀어 올려.','덤벨이 부딪히지 않게 통제해.'],['견갑골 안정','손목과 팔꿈치 정렬'],['벤치 각도를 지나치게 높이기'],'press')},
      {id:'ua-ohp',name:'덤벨 숄더 프레스',sets:2,reps:'8~12회',rest:120,category:'근력',guide:guide('전면·측면 삼각근, 삼두근',['덤벨을 어깨 옆에서 시작해.','갈비뼈가 들리지 않게 복부에 힘을 줘.','머리 위로 밀고 천천히 내려와.'],['허리를 과하게 꺾지 않기','통증 없는 범위'],['허리를 젖혀 밀기'],'press')},
      {id:'ua-lateral',name:'덤벨 사이드 레터럴 레이즈',sets:3,reps:'12~20회',rest:75,category:'근력',guide:guide('측면 삼각근',['덤벨을 몸 옆에 두고 팔꿈치를 살짝 굽혀.','팔을 옆으로 어깨 높이 전후까지 들어.','천천히 내려.'],['반동 줄이기','어깨 으쓱하지 않기'],['몸통 반동 사용'],'raise')},
      {id:'ua-curl',name:'인클라인 덤벨 컬',sets:2,reps:'10~15회',rest:75,category:'근력',guide:guide('이두근',['벤치에 등을 기대고 팔을 아래로 늘어뜨려.','팔꿈치를 고정하고 덤벨을 올려.','천천히 내려.'],['상완 고정','내려갈 때 통제'],['어깨를 앞으로 말기'],'curl')},
      {id:'ua-rotator',name:'사이드 라잉 덤벨 외회전',sets:2,reps:'12~20회(각 팔)',rest:60,category:'어깨 강화',guide:guide('회전근개, 극하근·소원근',['옆으로 누워 위쪽 팔꿈치를 옆구리에 붙이고 90도로 굽혀.','아주 가벼운 덤벨을 들고 팔꿈치를 고정한 채 손을 천장 쪽으로 회전해.','천천히 돌아와.'],['팔꿈치를 옆구리에 고정','몸통이 뒤로 굴러가지 않게'],['무거운 덤벨 사용'],'raise')},
      {id:'ua-abwheel',name:'AB 휠 롤아웃',sets:3,reps:'6~12회',rest:75,category:'코어',guide:guide('복직근, 복횡근 등 몸통 안정화 근육',['무릎을 바닥에 대고 휠을 어깨 아래에 둬.','갈비뼈와 골반을 정렬하고 복부에 힘을 줘.','허리가 꺾이지 않는 범위까지만 굴린 뒤 돌아와.'],['허리 중립 유지','가능한 범위부터 진행'],['허리가 처진 채 멀리 뻗기'],'core')},
      {id:'ua-carry',name:'덤벨 수트케이스 캐리',sets:3,reps:'좌우 20~40m 또는 20~40초',rest:60,category:'코어',guide:guide('복사근, 복횡근, 척추 안정화 근육',['한 손에 덤벨을 들고 똑바로 서.','몸통이 덤벨 쪽으로 기울지 않도록 복부에 힘을 줘.','골반과 어깨를 수평으로 유지하며 걸어.'],['몸통 수직 유지','양쪽 같은 거리 수행'],['덤벨 쪽으로 기울기'],'core')}

    ]
  },
  lowerA: {
    title:'하체 A', subtitle:'하체 근력 · 무릎 관리 · 코어',
    exercises:[

      {id:'la-box',name:'박스 스쿼트',sets:3,reps:'8~10회',rest:180,category:'근력',guide:guide('대퇴사두근, 둔근',['안정적인 박스 앞에 발을 어깨너비로 둬.','엉덩이를 뒤로 보내며 통제해서 앉아.','박스에 튕기지 말고 발 전체로 밀어 일어나.'],['발바닥 전체로 지면 누르기','무릎과 발끝 방향 맞추기'],['박스에 털썩 주저앉기'],'squat')},
      {id:'la-rdl',name:'덤벨 루마니안 데드리프트',sets:3,reps:'8~12회',rest:180,category:'근력',guide:guide('햄스트링, 둔근, 척추기립근',['덤벨을 허벅지 앞에 두고 무릎을 살짝 굽혀.','엉덩이를 뒤로 밀며 덤벨을 다리에 가깝게 내려.','햄스트링이 늘어나는 지점에서 일어나.'],['허리 중립','덤벨을 몸 가까이'],['허리 둥글게 말기'],'hinge')},
      {id:'la-hip',name:'힙 쓰러스트',sets:3,reps:'8~12회',rest:150,category:'근력',guide:guide('대둔근, 햄스트링',['등 위쪽을 벤치에 기대고 발을 바닥에 둬.','엉덩이를 들어 몸통과 허벅지가 수평이 되게 해.','꼭대기에서 엉덩이를 조이고 내려.'],['허리 과신전 방지','발바닥 전체로 밀기'],['허리를 젖혀 높이 올리기'],'hinge')},
      {id:'la-curl',name:'레그 컬',sets:2,reps:'10~15회',rest:75,category:'근력',guide:guide('햄스트링',['기구 축과 무릎 관절 위치를 맞춰.','뒤꿈치를 엉덩이 방향으로 당겨.','천천히 펴며 돌아와.'],['골반이 들리지 않게','통증 없는 범위'],['반동 사용'],'curl')},
      {id:'la-slr',name:'스트레이트 레그 레이즈',sets:2,reps:'12~15회(각 다리)',rest:60,category:'무릎 강화',guide:guide('대퇴사두근, 고관절 굴곡근',['한쪽 무릎은 굽히고 반대쪽 다리는 편 채 누워.','편 다리의 허벅지 앞쪽에 힘을 주고 들어.','허리가 뜨지 않게 천천히 내려.'],['무릎을 편 상태 유지','통증 없는 범위'],['반동으로 다리 들기'],'core')},
      {id:'la-calf',name:'카프 레이즈',sets:2,reps:'15~20회',rest:60,category:'근력',guide:guide('비복근, 가자미근',['발 앞부분을 바닥이나 발판에 둬.','뒤꿈치를 천천히 들어.','위에서 잠깐 멈추고 천천히 내려.'],['가동 범위 통제','반동 금지'],['발목 튕기기'],'raise')},
      {id:'la-weighted-crunch',name:'중량 크런치',sets:3,reps:'10~15회',rest:60,category:'코어',guide:guide('복직근',['등을 대고 누워 무릎을 굽혀.','가슴 앞에 원판이나 덤벨을 안고 갈비뼈를 골반 쪽으로 말아 올려.','어깨뼈가 바닥에서 살짝 떨어지면 내려와.'],['목을 잡아당기지 않기','복부 수축에 집중'],['윗몸일으키기처럼 상체 전체 세우기'],'core')},
      {id:'la-reverse-crunch',name:'리버스 크런치',sets:3,reps:'10~15회',rest:60,category:'코어',guide:guide('복직근',['등을 대고 누워 무릎을 굽혀 들어.','복부를 수축하며 골반을 바닥에서 살짝 말아 올려.','반동 없이 천천히 돌아와.'],['골반 말아 올리기','반동 최소화'],['다리만 흔들기'],'core')},
      {id:'la-sideplank',name:'사이드 플랭크',sets:3,reps:'20~45초(각 방향)',rest:60,category:'코어',guide:guide('복사근, 중둔근',['옆으로 누워 팔꿈치를 어깨 아래 둬.','골반을 들어 머리부터 발목까지 일직선으로 만들어.','호흡을 유지하며 버텨.'],['골반 처짐 방지','목 중립'],['골반이 처진 채 버티기'],'core')}

    ]
  },
  upperB: {
    title:'상체 B', subtitle:'가슴 · 등 두께 · 팔',
    exercises:[
      { id:'ub-bench', name:'벤치프레스', sets:3, reps:'6~10회', rest:150, category:'근력', guide:guide('대흉근, 삼두근, 전면 삼각근',['눈이 바벨 아래에 오도록 누워.','견갑골을 안정시키고 발을 바닥에 둬.','바를 가슴 중간 부근으로 내리고 밀어 올려.'],['손목과 팔꿈치 정렬','안전바 또는 보조자 사용'],['바를 튕기기','어깨 통증을 무시하기'],'press') },
      { id:'ub-incline', name:'인클라인 덤벨 프레스', sets:2, reps:'8~12회', rest:150, category:'근력', guide:guide('윗가슴, 삼두근, 전면 삼각근',['벤치 각도를 20~30도로 맞추고 덤벨을 어깨 위에서 시작해.','팔꿈치를 몸통에서 약 30~60도 벌려 가슴 윗부분 옆까지 내린 뒤 밀어 올려.','덤벨을 부딪히지 말고 통제해서 반복해.'],['손목과 팔꿈치 정렬','허리 과하게 젖히지 않기'],['벤치 각도를 지나치게 높이기','덤벨을 튕기기'],'press') },
      { id:'ub-row', name:'체스트 서포티드 로우', sets:3, reps:'8~12회', rest:120, category:'근력', noCable:{name:'벤치 지지 덤벨 로우', reps:'8~12회', rest:120, guide:guide('광배근, 능형근, 승모근',['가슴을 벤치에 지지해.','덤벨을 몸통 옆으로 당겨.','허리 반동 없이 천천히 내려.'],['가슴 패드 유지','목 길게'],['상체를 들어 반동 사용'],'row')}, guide:guide('등 중부, 광배근',['가슴을 패드에 붙여.','팔꿈치를 뒤로 당기며 손잡이를 몸통 쪽으로 이동해.','천천히 시작 위치로 돌아와.'],['몸통 고정','어깨 으쓱하지 않기'],['허리로 반동 주기'],'row') },
      { id:'ub-lat', name:'뉴트럴 그립 랫풀다운', sets:2, reps:'10~12회', rest:120, category:'근력', guide:guide('광배근, 이두근',['중립 손잡이를 잡고 상체를 세워.','팔꿈치를 옆구리 방향으로 내리며 당겨.','천천히 팔을 펴.'],['목 뒤로 당기지 않기','몸통 흔들림 줄이기'],['상체를 크게 뒤로 젖히기'],'pull') },
      { id:'ub-fly', name:'덤벨 플라이', sets:2, reps:'12~15회', rest:75, category:'근력', guide:guide('대흉근',['벤치에 누워 덤벨을 가슴 위에서 시작해.','팔꿈치를 살짝 굽힌 채 양옆으로 벌려.','가슴이 편안하게 늘어나는 범위에서 다시 모아.'],['팔꿈치 각도 유지','어깨 앞쪽 통증 없는 범위'],['너무 깊게 내려 어깨에 부담 주기'],'fly') },
      { id:'ub-rear', name:'리어 델트 레이즈', sets:3, reps:'12~20회', rest:75, category:'근력', guide:guide('후면 삼각근',['상체를 앞으로 숙이거나 가슴을 벤치에 지지해.','팔꿈치를 살짝 굽히고 양옆·뒤쪽으로 벌려.','승모근을 과하게 쓰지 않고 천천히 내려.'],['가벼운 무게','목과 어깨 힘 빼기'],['몸통 반동 사용'],'raise') },
      { id:'ub-lateral', name:'사이드 레터럴 레이즈', sets:2, reps:'12~20회', rest:75, category:'근력', guide:guide('측면 삼각근',['덤벨을 옆에 들고 팔꿈치를 부드럽게 굽혀.','팔을 어깨 높이 부근까지 들어.','천천히 내려.'],['반동 최소화','통제된 가동 범위'],['어깨를 으쓱해 들어 올리기'],'raise') },
      { id:'ub-triceps', name:'덤벨 오버헤드 삼두 익스텐션', sets:2, reps:'10~15회', rest:75, category:'근력', guide:guide('삼두근 긴갈래 중심',['덤벨 한 개를 양손으로 잡고 머리 위에 들어.','팔꿈치를 위쪽으로 향하게 한 채 덤벨을 머리 뒤로 내려.','팔꿈치를 펴서 시작 위치로 돌아와.'],['갈비뼈 들림 방지','팔꿈치 통증 없는 범위'],['허리를 젖혀 무게 들기'],'press') },
      { id:'ub-hammer', name:'해머 컬', sets:2, reps:'10~15회', rest:75, category:'근력', guide:guide('상완근, 상완요골근, 이두근',['덤벨을 손바닥이 서로 마주 보게 잡아.','팔꿈치를 옆구리에 두고 들어 올려.','천천히 내려.'],['손목 중립','몸통 반동 금지'],['어깨를 흔들어 들어 올리기'],'curl') },
      {id:'ub-knee-raise',name:'캡틴스 체어 니 레이즈',sets:3,reps:'10~15회',rest:60,category:'코어',guide:guide('복직근, 고관절 굴곡근',['팔꿈치와 등을 패드에 지지해.','무릎을 굽힌 채 골반을 살짝 말아 올리며 들어.','반동 없이 천천히 내려.'],['허리가 과하게 꺾이지 않게','골반 말아 올리기'],['다리를 흔들어 반동 사용'],'core')},
      {id:'ub-carry',name:'덤벨 수트케이스 캐리',sets:2,reps:'좌우 20~40m 또는 20~40초',rest:60,category:'코어',guide:guide('복사근, 복횡근, 척추 안정화 근육',['한 손에 덤벨을 들고 서.','몸통이 덤벨 쪽으로 기울지 않도록 복부에 힘을 줘.','골반과 어깨를 수평으로 유지하며 걸어.'],['몸통 수직 유지','양쪽 같은 거리 수행'],['덤벨 쪽으로 기울기'],'core')}
    ]
  },
  lowerB: {
    title:'하체 B', subtitle:'둔근 · 햄스트링 · 하체 균형',
    exercises:[
      
      { id:'lb-hip', name:'힙 쓰러스트', sets:3, reps:'8~12회', rest:120, category:'근력', guide:guide('대둔근',['등 위쪽을 벤치에 대고 발을 바닥에 둬.','골반을 들어 몸통과 허벅지를 정렬해.','엉덩이를 수축한 뒤 통제해서 내려.'],['갈비뼈 들림 방지','허리 과신전 방지'],['허리를 꺾어 높이 올리기'],'hinge') },
      { id:'lb-goblet', name:'고블릿 스쿼트', sets:2, reps:'8~12회', rest:120, category:'근력', guide:guide('대퇴사두근, 둔근',['덤벨을 가슴 앞에 잡고 발을 편안한 너비로 둬.','통증 없는 범위에서 엉덩이를 아래·뒤로 내려.','발 전체로 바닥을 밀며 일어나.'],['무릎과 발끝 방향 맞추기','통증 없는 깊이'],['통증을 참으며 깊이 내려가기'],'squat') },
      { id:'lb-rdl', name:'덤벨 루마니안 데드리프트', sets:2, reps:'10~12회', rest:120, category:'근력', guide:guide('햄스트링, 둔근',['덤벨을 허벅지 앞에 두고 무릎을 살짝 굽혀.','엉덩이를 뒤로 보내며 덤벨을 다리 가까이 내려.','햄스트링이 늘어나는 범위에서 일어나.'],['등 중립','덤벨을 몸 가까이'],['허리 둥글게 말기'],'hinge') },
      { id:'lb-curl', name:'레그 컬', sets:2, reps:'10~15회', rest:75, category:'근력', guide:guide('햄스트링',['무릎 축과 기구 축을 맞춰.','뒤꿈치를 엉덩이 방향으로 당겨.','천천히 펴며 돌아와.'],['반동 없이','통증 없는 범위'],['골반을 들어 반동 사용'],'curl') },
      { id:'lb-calf', name:'카프 레이즈', sets:2, reps:'15~20회', rest:60, category:'근력', guide:guide('비복근, 가자미근',['발 앞부분을 바닥이나 발판에 둬.','뒤꿈치를 천천히 들어 올려.','위에서 잠깐 멈추고 천천히 내려.'],['가동 범위 통제','반동 금지'],['발목을 튕기기'],'raise') },
      
      {id:'lb-weighted-crunch',name:'중량 크런치',sets:3,reps:'10~15회',rest:60,category:'코어',guide:guide('복직근',['등을 대고 누워 무릎을 굽혀.','가슴 앞에 원판이나 덤벨을 안고 갈비뼈를 골반 쪽으로 말아 올려.','어깨뼈가 바닥에서 살짝 떨어지면 천천히 내려와.'],['목을 잡아당기지 않기','복부 수축에 집중'],['상체 전체를 일으키기'],'core')},
      { id:'lb-sideplank', name:'사이드 플랭크', sets:2, reps:'30~45초', rest:45, category:'코어', guide:guide('복사근, 중둔근',['옆으로 누워 팔꿈치를 어깨 아래 둬.','골반을 들어 머리부터 발끝까지 일직선으로 만들어.','호흡을 유지하며 버텨.'],['골반 처짐 방지','목 중립'],['어깨에 통증이 있는데 버티기'],'core') }
    ]
  }
};

const $ = (id) => document.getElementById(id);
const safeParse = (value, fallback) => { try { return value ? JSON.parse(value) : fallback; } catch { return fallback; } };
const loadState = () => safeParse(localStorage.getItem(STORAGE_KEY), { gym:'cable', defaultRest:75, wakeLock:true, overrides:{}, logs:[], session:null });
let state = loadState();
state.logs = Array.isArray(state.logs) ? state.logs : [];
state.logs.forEach(log => { if (!Array.isArray(log.setRecords)) log.setRecords = []; });
state.overrides = state.overrides || {};
if (state.session) {
  if (!Array.isArray(state.session.setRecords)) state.session.setRecords = [];
  if (!state.session.weightByExercise) state.session.weightByExercise = {};
  if (state.session.currentWeightKg === undefined) state.session.currentWeightKg = null;
}
let selectedRoutine = 'upperA';
let calendarCursor = new Date();
let selectedDate = localDateKey(new Date());
let timerInterval = null;
let wakeLockSentinel = null;
let swRegistration = null;
let pendingSwap = null;
let toastTimeout = null;
let lastRestNotifiedFor = null;

function localDateKey(date) {
  const y = date.getFullYear(); const m = String(date.getMonth()+1).padStart(2,'0'); const d = String(date.getDate()).padStart(2,'0');
  return `${y}-${m}-${d}`;
}
function parseDateKey(key) { const [y,m,d] = key.split('-').map(Number); return new Date(y,m-1,d); }
function saveState() { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); renderSummary(); }
function formatDuration(ms) { const min = Math.max(0, Math.floor(ms/60000)); const h = Math.floor(min/60); const m = min%60; return `${h}시간 ${String(m).padStart(2,'0')}분`; }
function formatClock(ms) { const total = Math.max(0, Math.ceil(ms/1000)); const mm = Math.floor(total/60); const ss = total%60; return `${String(mm).padStart(2,'0')}:${String(ss).padStart(2,'0')}`; }
function currentRoutine() { return ROUTINES[selectedRoutine]; }
function overrideKey(routineId, exerciseId) { return `${state.gym}:${routineId}:${exerciseId}`; }
function getExercise(routineId, exercise) {
  const override = state.overrides[overrideKey(routineId, exercise.id)];
  if (override) return { ...exercise, ...override, id:exercise.id, originalName:exercise.name, isAlternative:true };
  if (state.gym === 'limited' && exercise.noCable) return { ...exercise, ...exercise.noCable, id:exercise.id, originalName:exercise.name, isAlternative:true };
  return { ...exercise, originalName:exercise.name, isAlternative:false };
}
function getRoutineExercises(routineId) { return ROUTINES[routineId].exercises.map(ex => getExercise(routineId, ex)); }
function showToast(message) {
  const el = $('toast'); el.textContent = message; el.classList.add('show');
  clearTimeout(toastTimeout); toastTimeout = setTimeout(() => el.classList.remove('show'), 2600);
}
function renderSummary() {
  const now = new Date(); const monthPrefix = `${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,'0')}`;
  const monthLogs = state.logs.filter(log => log.date.startsWith(monthPrefix));
  const total = monthLogs.reduce((sum, log) => sum + log.durationMs, 0);
  $('monthTotal').textContent = formatDuration(total);
  $('monthCount').textContent = `운동 기록 ${monthLogs.length}회`;
  const todayLogs = state.logs.filter(log => log.date === localDateKey(now));
  if (todayLogs.length) {
    $('todayStatus').textContent = `${todayLogs.length}회 완료`;
    $('todayDuration').textContent = formatDuration(todayLogs.reduce((s,l)=>s+l.durationMs,0));
  } else {
    $('todayStatus').textContent = state.session && localDateKey(new Date(state.session.startedAt)) === localDateKey(now) ? '진행 중' : '기록 없음';
    $('todayDuration').textContent = state.session ? '운동을 이어서 진행할 수 있어요' : '아직 운동하지 않았어요';
  }
}
function renderRoutine() {
  document.querySelectorAll('.routine-tab').forEach(btn => btn.classList.toggle('selected', btn.dataset.routine === selectedRoutine));
  const routine = currentRoutine();
  $('routineMeta').textContent = `${routine.subtitle} · ${routine.exercises.length}개 운동 · 세트별 휴식 타이머 포함`;
  $('gymPill').textContent = state.gym === 'cable' ? '케이블 있는 헬스장' : '케이블 없는 헬스장';
  const active = state.session;
  if (active) {
    $('activeSessionBanner').classList.remove('hidden');
    $('activeSessionText').textContent = `${ROUTINES[active.routine].title} · ${active.phase === 'rest' ? '휴식 중' : active.phase === 'paused' ? '일시정지' : '운동 진행 중'}`;
    $('resumeSessionBtn').textContent = active.routine === selectedRoutine ? '이어하기' : `${ROUTINES[active.routine].title} 이어하기`;
  } else $('activeSessionBanner').classList.add('hidden');

  const sessionForRoutine = active && active.routine === selectedRoutine ? active : null;
  $('exerciseList').innerHTML = getRoutineExercises(selectedRoutine).map((ex, index) => {
    const complete = sessionForRoutine && index < sessionForRoutine.exerciseIndex;
    const current = sessionForRoutine && index === sessionForRoutine.exerciseIndex;
    const setsDone = current ? sessionForRoutine.completedSets : 0;
    return `<article class="exercise-card ${complete?'completed-card':''}">
      <div class="exercise-main"><img class="exercise-thumb" src="./images/${exerciseImagePath(ex)}" alt="${escapeAttr(ex.name)} 참고 이미지" loading="lazy"><div class="exercise-card-copy"><div class="exercise-name">${index+1}. ${escapeHtml(ex.name)} ${complete?'✓':''}</div><div class="exercise-detail">${escapeHtml(ex.reps)} · 휴식 ${formatRest(ex.rest)} · ${escapeHtml(ex.category)}</div>
      <div class="exercise-tags"><span class="tag">${ex.sets}세트</span>${ex.isAlternative?'<span class="tag">대체 운동</span>':''}${current?`<span class="tag">현재 ${setsDone}/${ex.sets}세트 완료</span>`:''}</div></div></div>
      <div class="exercise-actions"><button class="mini-button guide" data-guide="${ex.id}" data-routine="${selectedRoutine}">자세 가이드</button><button class="mini-button" data-swap="${ex.id}" data-routine="${selectedRoutine}">운동 교체</button></div>
    </article>`;
  }).join('');
  $('exerciseList').querySelectorAll('[data-guide]').forEach(btn => btn.addEventListener('click', () => openGuide(btn.dataset.routine, btn.dataset.guide)));
  $('exerciseList').querySelectorAll('[data-swap]').forEach(btn => btn.addEventListener('click', () => openSwap(btn.dataset.routine, btn.dataset.swap)));
  renderTracker();
}
function formatRest(seconds) { return seconds >= 60 ? `${Math.floor(seconds/60)}분${seconds%60?` ${seconds%60}초`:''}` : `${seconds}초`; }
function escapeHtml(str) { return String(str).replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch])); }
function activeExercise() {
  if (!state.session) return null;
  const list = getRoutineExercises(state.session.routine);
  return list[state.session.exerciseIndex] || null;
}
function sessionElapsedMs() {
  const s = state.session; if (!s) return 0;
  const stop = s.pausedAt || Date.now();
  return Math.max(0, stop - s.startedAt - (s.pausedMs || 0));
}
function renderTracker() {
  const s = state.session;
  const buttons = ['startWorkoutBtn','completeSetBtn','skipRestBtn','pauseWorkoutBtn','finishWorkoutBtn'];
  buttons.forEach(id => $(id).classList.add('hidden'));
  $('restProgressBar').style.width = '0%';
  if (!s) {
    $('setWeightPanel')?.classList.add('hidden');
    $('trackerTitle').textContent = '운동을 시작해 볼까요?';
    $('timerDisplay').textContent = '00:00';
    $('trackerMessage').textContent = '운동 분할을 선택하고 시작 버튼을 눌러주세요.';
    $('trackerDot').classList.remove('live');
    $('startWorkoutBtn').classList.remove('hidden');
    $('startWorkoutBtn').textContent = '운동 시작';
    $('wakeLockNote').textContent = '운동 중 화면 켜짐 유지 기능은 지원 기기에서 사용할 수 있어요.';
    return;
  }
  const ex = activeExercise();
  $('trackerDot').classList.toggle('live', s.phase !== 'paused' && s.phase !== 'completed');
  const weightPanel = $('setWeightPanel');
  if (weightPanel) weightPanel.classList.toggle('hidden', s.phase !== 'work' || !ex);
  if (s.phase === 'completed') {
    $('trackerTitle').textContent = '운동 완료!';
    $('timerDisplay').textContent = formatClock(sessionElapsedMs());
    $('trackerMessage').textContent = '오늘 운동을 저장하면 달력에 기록돼요.';
    $('finishWorkoutBtn').classList.remove('hidden');
    $('finishWorkoutBtn').textContent = '운동 기록 저장';
    return;
  }
  if (s.phase === 'rest') {
    $('trackerTitle').textContent = `${ex ? ex.name : '다음 운동'} · 휴식 중`;
    const remain = Math.max(0, s.restEndsAt - Date.now());
    $('timerDisplay').textContent = formatClock(remain);
    $('trackerMessage').textContent = `${s.afterRest?.nextSet ? `${s.afterRest.nextSet}세트 준비` : '다음 종목 준비'} · 총 운동 시간 ${formatClock(sessionElapsedMs())}`;
    $('skipRestBtn').classList.remove('hidden'); $('pauseWorkoutBtn').classList.remove('hidden');
    $('finishWorkoutBtn').classList.remove('hidden'); $('finishWorkoutBtn').textContent = '운동 종료 및 저장';
    const duration = s.restDurationMs || 1; const elapsed = duration - remain;
    $('restProgressBar').style.width = `${Math.min(100, Math.max(0, elapsed/duration*100))}%`;
    return;
  }
  if (s.phase === 'paused') {
    $('trackerTitle').textContent = '운동 일시정지';
    $('timerDisplay').textContent = formatClock(sessionElapsedMs());
    $('trackerMessage').textContent = '이어하기를 누르면 운동과 휴식 타이머가 다시 시작돼요.';
    $('startWorkoutBtn').classList.remove('hidden'); $('startWorkoutBtn').textContent = '운동 재개';
    $('finishWorkoutBtn').classList.remove('hidden'); $('finishWorkoutBtn').textContent = '운동 종료 및 저장';
    return;
  }
  $('trackerTitle').textContent = `${ROUTINES[s.routine].title} · ${ex ? ex.name : '운동'}`;
  $('timerDisplay').textContent = formatClock(sessionElapsedMs());
  $('trackerMessage').textContent = `${s.exerciseIndex+1}/${ROUTINES[s.routine].exercises.length} 종목 · ${s.currentSet}/${ex.sets}세트 · ${ex.reps}`;
  if (weightPanel && ex) {
    $('weightExerciseLabel').textContent = `${s.currentSet}세트 · ${ex.name}`;
    const weightInput = $('setWeightInput');
    const nextWeight = s.currentWeightKg;
    if (document.activeElement !== weightInput) weightInput.value = nextWeight === null || nextWeight === undefined ? '' : String(nextWeight);
  }
  $('completeSetBtn').classList.remove('hidden'); $('pauseWorkoutBtn').classList.remove('hidden'); $('finishWorkoutBtn').classList.remove('hidden');
  $('finishWorkoutBtn').textContent = '운동 종료 및 저장';
}
function persistSession() { saveState(); }
function getLastLoggedWeight(routineId, exerciseId, exerciseName) {
  for (const log of [...state.logs].sort((a,b) => (b.savedAt || 0) - (a.savedAt || 0))) {
    if (log.routine !== routineId || !Array.isArray(log.setRecords)) continue;
    const match = [...log.setRecords].reverse().find(record => record.exerciseId === exerciseId && (!exerciseName || record.exerciseName === exerciseName) && record.weightKg !== null && record.weightKg !== undefined && Number.isFinite(Number(record.weightKg)));
    if (match) return Number(match.weightKg);
  }
  return null;
}
function setCurrentWeight(rawValue) {
  const s = state.session;
  if (!s || s.phase !== 'work') return;
  const normalized = String(rawValue).trim();
  const value = normalized === '' ? null : Number(normalized);
  if (value !== null && (!Number.isFinite(value) || value < 0 || value > 500)) return;
  s.currentWeightKg = value;
  if (!s.weightByExercise) s.weightByExercise = {};
  const ex = activeExercise();
  if (ex) s.weightByExercise[ex.id] = value;
}
function adjustCurrentWeight(delta) {
  const input = $('setWeightInput');
  const current = input.value.trim() === '' ? (state.session?.currentWeightKg ?? 0) : Number(input.value);
  const next = Math.max(0, Math.round((current + delta) * 10) / 10);
  input.value = next.toFixed(1).replace(/\.0$/, '');
  setCurrentWeight(input.value);
  persistSession();
}
function startWorkout() {
  if (state.session && state.session.phase === 'paused') { resumeWorkout(); return; }
  if (state.session) { showToast('이미 진행 중인 운동이 있어요. 이어하기를 눌러주세요.'); return; }
  const firstExercise = getRoutineExercises(selectedRoutine)[0];
  state.session = { id:crypto.randomUUID ? crypto.randomUUID() : String(Date.now()), routine:selectedRoutine, startedAt:Date.now(), pausedMs:0, phase:'work', exerciseIndex:0, currentSet:1, completedSets:0, setRecords:[], weightByExercise:{}, currentWeightKg:firstExercise ? getLastLoggedWeight(selectedRoutine, firstExercise.id, firstExercise.name) : null };
  persistSession();
  requestWakeLock();
  ensureNotificationsReady();
  startTicker(); renderRoutine();
  showToast(`${ROUTINES[selectedRoutine].title} 운동을 시작했어요.`);
}
function resumeWorkout() {
  const s = state.session; if (!s) return;
  if (s.phase === 'paused') {
    const now = Date.now(); s.pausedMs = (s.pausedMs || 0) + (now - s.pausedAt);
    if (s.pausedFrom === 'rest') { s.phase = 'rest'; s.restEndsAt = now + (s.pausedRestRemaining || 0); }
    else s.phase = 'work';
    s.pausedAt = null; s.pausedFrom = null; s.pausedRestRemaining = null;
    persistSession(); requestWakeLock(); startTicker();
  }
  selectedRoutine = s.routine; switchView('workout'); renderRoutine();
}
function pauseWorkout() {
  const s = state.session; if (!s || s.phase === 'paused' || s.phase === 'completed') return;
  s.pausedFrom = s.phase;
  if (s.phase === 'rest') s.pausedRestRemaining = Math.max(0, s.restEndsAt - Date.now());
  s.pausedAt = Date.now(); s.phase = 'paused';
  releaseWakeLock(); persistSession(); renderRoutine();
}
function completeSet() {
  const s = state.session; if (!s || s.phase !== 'work') return;
  const ex = activeExercise(); if (!ex) return;
  if (!Array.isArray(s.setRecords)) s.setRecords = [];
  if (!s.weightByExercise) s.weightByExercise = {};
  const inputValue = $('setWeightInput')?.value?.trim() ?? '';
  setCurrentWeight(inputValue);
  const weightValue = s.currentWeightKg === undefined ? null : s.currentWeightKg;
  s.setRecords.push({ exerciseId:ex.id, exerciseName:ex.name, setNumber:s.currentSet, weightKg:Number.isFinite(Number(weightValue)) && weightValue !== null ? Number(weightValue) : null, targetReps:ex.reps, recordedAt:Date.now() });
  s.weightByExercise[ex.id] = weightValue;
  const completed = s.currentSet;
  const isLastSet = completed >= ex.sets;
  const isLastExercise = s.exerciseIndex >= ROUTINES[s.routine].exercises.length - 1;
  s.completedSets = (s.completedSets || 0) + 1;
  let afterRest;
  if (isLastSet) afterRest = isLastExercise ? { finish:true } : { exerciseIndex:s.exerciseIndex+1, nextSet:1 };
  else afterRest = { exerciseIndex:s.exerciseIndex, nextSet:completed+1 };
  const rest = ex.rest || Number(state.defaultRest) || 75;
  s.phase = 'rest'; s.restStartedAt = Date.now(); s.restDurationMs = rest*1000; s.restEndsAt = Date.now()+rest*1000; s.afterRest = afterRest;
  persistSession(); startTicker(); renderRoutine();
  showToast(`${completed}세트 완료 · ${formatRest(rest)} 휴식`);
}
function skipRest() {
  const s = state.session; if (!s || s.phase !== 'rest') return;
  advanceAfterRest();
}
function advanceAfterRest() {
  const s = state.session; if (!s || s.phase !== 'rest') return;
  const next = s.afterRest;
  if (next?.finish) {
    s.phase = 'completed'; s.restEndsAt = null; s.afterRest = null;
    releaseWakeLock(); playAlarm(); notify('운동 완료', '모든 종목을 마쳤어요. 운동 기록을 저장하세요.');
  } else {
    const previousExerciseIndex = s.exerciseIndex;
    s.exerciseIndex = next.exerciseIndex; s.currentSet = next.nextSet;
    if (next.exerciseIndex !== previousExerciseIndex) {
      s.completedSets = 0;
      const nextExercise = getRoutineExercises(s.routine)[s.exerciseIndex];
      const inSessionWeight = nextExercise && Object.prototype.hasOwnProperty.call(s.weightByExercise || {}, nextExercise.id) ? s.weightByExercise[nextExercise.id] : undefined;
      s.currentWeightKg = inSessionWeight !== undefined ? inSessionWeight : (nextExercise ? getLastLoggedWeight(s.routine, nextExercise.id, nextExercise.name) : null);
    } else if (s.weightByExercise && Object.prototype.hasOwnProperty.call(s.weightByExercise, activeExercise()?.id)) {
      s.currentWeightKg = s.weightByExercise[activeExercise().id];
    }
    s.phase = 'work'; s.restEndsAt = null; s.restStartedAt = null; s.afterRest = null;
    playAlarm(); notify('휴식 종료', '다음 세트를 시작하세요.');
  }
  persistSession(); renderRoutine();
}
function finishWorkout() {
  const s = state.session; if (!s) return;
  const durationMs = sessionElapsedMs();
  if (durationMs < 10_000 && !confirm('운동 시간이 10초 미만이에요. 기록을 저장할까요?')) return;
  const date = localDateKey(new Date(s.startedAt));
  const doneCount = s.phase === 'completed' ? ROUTINES[s.routine].exercises.length : s.exerciseIndex + (s.phase === 'rest' && s.afterRest?.finish ? 1 : 0);
  state.logs.push({ id:s.id, date, routine:s.routine, title:ROUTINES[s.routine].title, durationMs, completedExercises:doneCount, setRecords:Array.isArray(s.setRecords) ? s.setRecords : [], savedAt:Date.now() });
  state.session = null;
  releaseWakeLock(); stopTicker(); saveState(); renderRoutine(); renderCalendar();
  showToast(`${ROUTINES[s.routine].title} · ${formatDuration(durationMs)} 기록 저장 완료`);
}
function startTicker() { if (timerInterval) clearInterval(timerInterval); timerInterval = setInterval(tick, 250); tick(); }
function stopTicker() { if (timerInterval) clearInterval(timerInterval); timerInterval = null; }
function tick() {
  const s = state.session; if (!s) { stopTicker(); return; }
  if (s.phase === 'rest' && Date.now() >= s.restEndsAt) {
    const token = `${s.id}:${s.restStartedAt}`;
    if (lastRestNotifiedFor !== token) { lastRestNotifiedFor = token; advanceAfterRest(); return; }
  }
  if (s.phase === 'rest') {
    const remain = Math.max(0, s.restEndsAt - Date.now());
    $('timerDisplay').textContent = formatClock(remain);
    const duration = s.restDurationMs || 1;
    $('restProgressBar').style.width = `${Math.min(100, Math.max(0, (duration-remain)/duration*100))}%`;
  } else if (s.phase === 'work' || s.phase === 'paused' || s.phase === 'completed') $('timerDisplay').textContent = formatClock(sessionElapsedMs());
}
function processExpiredRest() {
  const s = state.session;
  if (s && s.phase === 'rest' && Date.now() >= s.restEndsAt) advanceAfterRest();
}
function playAlarm() {
  try {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;
    const ctx = new AudioContextClass(); const oscillator = ctx.createOscillator(); const gain = ctx.createGain();
    oscillator.type = 'sine'; oscillator.frequency.value = 880; gain.gain.value = .08;
    oscillator.connect(gain); gain.connect(ctx.destination); oscillator.start(); oscillator.stop(ctx.currentTime + .35);
    oscillator.onended = () => ctx.close();
  } catch (error) { /* audio may be blocked until a user gesture */ }
  if ('vibrate' in navigator) navigator.vibrate([180,80,180]);
}
async function ensureNotificationsReady() {
  if (!('serviceWorker' in navigator)) return;
  try { swRegistration = swRegistration || await navigator.serviceWorker.ready; } catch { /* offline or unsupported */ }
}
async function notify(title, body) {
  if (!('Notification' in window) || Notification.permission !== 'granted') return;
  try {
    const registration = swRegistration || (await navigator.serviceWorker.ready);
    if (registration && registration.showNotification) await registration.showNotification(title, { body, icon:'icon.svg', badge:'icon.svg', tag:'hybrid-training-timer', renotify:true, vibrate:[180,80,180] });
  } catch (error) { console.warn('Notification unavailable', error); }
}
async function requestNotificationPermission() {
  if (!('Notification' in window)) { showToast('이 브라우저는 알림을 지원하지 않아요.'); return; }
  try {
    const result = await Notification.requestPermission();
    showToast(result === 'granted' ? '알림이 허용됐어요.' : '알림이 허용되지 않았어요.');
    $('notificationBtn').textContent = result === 'granted' ? '알림 허용됨' : '다시 설정 확인';
  } catch { showToast('알림 권한을 요청하지 못했어요.'); }
}
async function requestWakeLock() {
  if (!state.wakeLock || !('wakeLock' in navigator) || document.visibilityState !== 'visible') {
    $('wakeLockNote').textContent = '화면 켜짐 유지 기능을 사용할 수 없거나 비활성화돼 있어요.'; return;
  }
  try {
    wakeLockSentinel = await navigator.wakeLock.request('screen');
    $('wakeLockNote').textContent = '화면 켜짐 유지가 활성화됐어요. 앱을 벗어나면 해제될 수 있어요.';
    wakeLockSentinel.addEventListener('release', () => { wakeLockSentinel = null; });
  } catch {
    $('wakeLockNote').textContent = '기기 설정 때문에 화면 켜짐 유지를 활성화하지 못했어요.';
  }
}
function releaseWakeLock() { if (wakeLockSentinel) { wakeLockSentinel.release().catch(()=>{}); wakeLockSentinel = null; } }
function onVisibilityChange() {
  processExpiredRest();
  if (state.session && state.session.phase !== 'paused' && state.session.phase !== 'completed' && document.visibilityState === 'visible') requestWakeLock();
  if (state.session) renderTracker();
}
const EXERCISE_IMAGES = {
  'ua-pullup':'pullup.jpg','ua-row':'chest_row.jpg','ua-incline':'incline_press.jpg','ua-ohp':'shoulder_press.jpg','ua-lateral':'lateral_raise.jpg','ua-curl':'incline_curl.jpg','ua-rotator':'external_rotation.svg','ua-abwheel':'ab_wheel.jpg','ua-carry':'suitcase_carry.jpg',
  'la-box':'box_squat.jpg','la-rdl':'rdl.jpg','la-hip':'hip_thrust.jpg','la-curl':'leg_curl.jpg','la-slr':'straight_leg_raise.jpg','la-calf':'calf_raise.jpg','la-weighted-crunch':'weighted_crunch.jpg','la-reverse-crunch':'reverse_crunch.jpg','la-sideplank':'side_plank.jpg',
  'ub-bench':'bench_press.jpg','ub-incline':'incline_press.jpg','ub-fly':'fly.jpg','ub-row':'chest_row.jpg','ub-lat':'pulldown.jpg','ub-rear':'rear_delt_raise.jpg','ub-lateral':'lateral_raise.jpg','ub-triceps':'overhead_extension.jpg','ub-hammer':'hammer_curl.jpg','ub-knee-raise':'captains_chair_knee_raise.svg','ub-carry':'suitcase_carry.jpg',
  'lb-hip':'hip_thrust.jpg','lb-goblet':'goblet_squat.jpg','lb-rdl':'rdl.jpg','lb-curl':'leg_curl.jpg','lb-calf':'calf_raise.jpg','lb-weighted-crunch':'weighted_crunch.jpg','lb-sideplank':'side_plank.jpg'
};
function exerciseImagePath(ex) {
  if (!ex) return null;
  if (EXERCISE_IMAGES[ex.id]) return EXERCISE_IMAGES[ex.id];
  const byName = {
    '덤벨 플라이':'fly.jpg','벤치프레스':'bench_press.jpg','인클라인 덤벨 프레스':'incline_press.jpg',
    '덤벨 숄더 프레스':'shoulder_press.jpg','사이드 레터럴 레이즈':'lateral_raise.jpg','덤벨 사이드 레터럴 레이즈':'lateral_raise.jpg',
    '인클라인 덤벨 컬':'incline_curl.jpg','해머 컬':'hammer_curl.jpg','덤벨 오버헤드 삼두 익스텐션':'overhead_extension.jpg',
    '덤벨 루마니안 데드리프트':'rdl.jpg','루마니안 데드리프트':'rdl.jpg','힙 쓰러스트':'hip_thrust.jpg',
    '레그 컬':'leg_curl.jpg','카프 레이즈':'calf_raise.jpg','박스 스쿼트':'box_squat.jpg','고블릿 스쿼트':'goblet_squat.jpg',
    '풀업':'pullup.jpg','덤벨 수트케이스 캐리':'suitcase_carry.jpg','AB 휠 롤아웃':'ab_wheel.jpg',
    '중량 크런치':'weighted_crunch.jpg','리버스 크런치':'reverse_crunch.jpg','사이드 플랭크':'side_plank.jpg',
    '캡틴스 체어 니 레이즈':'captains_chair_knee_raise.svg','사이드 라잉 덤벨 외회전':'external_rotation.svg',
    '체스트 서포티드 덤벨 로우':'chest_row.jpg','체스트 서포티드 로우':'chest_row.jpg','뉴트럴 그립 랫풀다운':'pulldown.jpg',
    '리어 델트 레이즈':'rear_delt_raise.jpg','덤벨 플라이':'fly.jpg'
  };
  return byName[ex.name] || null;
}
function guidePhoto(ex, type) {
  const file = exerciseImagePath(ex);
  if (!file) return `<div class="guide-no-photo"><strong>정확한 동작 자료를 확인하지 못했어요.</strong><p>잘못된 사진을 대신 표시하지 않도록 이미지를 생략했어요.</p></div>`;
  const isSvg = file.endsWith('.svg');
  return `<div class="guide-photo-wrap"><img class="guide-photo ${isSvg?'guide-diagram':''}" src="./images/${file}" alt="${escapeAttr(ex.name)} 동작 참고 이미지" loading="lazy"><span class="guide-visual-caption">${isSvg?'동작 설명 그림':'운동 동작 참고 사진'}</span></div>`;
}

function openGuide(routineId, exerciseId) {
  const base = ROUTINES[routineId].exercises.find(ex => ex.id === exerciseId); if (!base) return;
  const ex = getExercise(routineId, base); const g = ex.guide || base.guide;
  $('guideTitle').textContent = ex.name;
  $('guideVisual').innerHTML = guidePhoto(ex, g.visual || 'default');
  const notes = {
    setup:g.setup || '시작 전에 기구 위치와 몸의 정렬을 확인하고, 무리하지 않는 가동 범위를 정해요.',
    breathing:g.breathing || '힘을 쓰는 구간에서 숨을 내쉬고, 돌아오는 구간에서 들이마셔요.',
    tempo:g.tempo || '반동 없이 통제된 속도로 반복해요.',
    finish:g.finish || '통증이나 자세 붕괴가 생기면 중량 또는 가동 범위를 조절해요.'
  };
  $('guideBody').innerHTML = `<div class="guide-muscles"><strong>주요 부위</strong><span>${escapeHtml(g.muscles)}</span></div>
    <h4>1. 시작 자세</h4><p>${escapeHtml(notes.setup)}</p>
    <h4>2. 수행 순서</h4><ol>${g.steps.map(x=>`<li>${escapeHtml(x)}</li>`).join('')}</ol>
    <h4>3. 자세 체크</h4><ul>${g.cues.map(x=>`<li>${escapeHtml(x)}</li>`).join('')}</ul>
    <h4>4. 호흡과 속도</h4><p>${escapeHtml(notes.breathing)}<br><strong>권장 리듬:</strong> ${escapeHtml(notes.tempo)}</p>
    <h4>5. 흔한 실수</h4><ul>${g.mistakes.map(x=>`<li>${escapeHtml(x)}</li>`).join('')}</ul>
    <div class="guide-warning"><strong>중단 기준</strong><p>${escapeHtml(notes.finish)}</p></div>`;
  $('guideDialog').showModal();
}
function openSwap(routineId, exerciseId) {
  const base = ROUTINES[routineId].exercises.find(ex => ex.id === exerciseId); if (!base) return;
  pendingSwap = { routineId, exerciseId };
  $('swapTitle').textContent = `${base.name} 교체`;
  const current = getExercise(routineId, base);
  const options = [{name:base.name, reps:base.reps, rest:base.rest, label:'기본 운동'}, ...(base.noCable ? [{...base.noCable,label:'케이블 없는 헬스장 대체'}] : []), ...genericAlternatives(base)];
  const unique = options.filter((o,i,a)=>a.findIndex(x=>x.name===o.name)===i);
  $('swapOptions').innerHTML = unique.map(option => `<button class="swap-option" data-choice="${escapeAttr(option.name)}"><strong>${escapeHtml(option.name)} ${current.name===option.name?'✓':''}</strong><span>${escapeHtml(option.label || '선택 가능한 대체 운동')} · ${escapeHtml(option.reps || base.reps)} · 휴식 ${formatRest(option.rest || base.rest)}</span></button>`).join('') + `<button class="swap-option" data-choice="__reset"><strong>현재 헬스장 기본 구성으로 초기화</strong><span>사용자 지정 교체를 지우고 자동 대체 설정을 적용해요.</span></button>`;
  $('swapOptions').querySelectorAll('[data-choice]').forEach(btn => btn.addEventListener('click', () => chooseSwap(btn.dataset.choice)));
  $('swapDialog').showModal();
}
function escapeAttr(str) { return escapeHtml(str).replace(/`/g,'&#96;'); }
function genericAlternatives(ex) {
  const map = {
    'ua-row':[{name:'체스트 서포티드 덤벨 로우',reps:'8~12회',rest:120,label:'덤벨 대체'}],
    'ua-pallof':[{name:'사이드 플랭크',reps:'30~45초',rest:45,label:'맨몸 대체'}],
    'ub-row':[{name:'원암 덤벨 로우',reps:'8~12회',rest:120,label:'덤벨 대체'}],
    'ub-fly':[{name:'덤벨 스퀴즈 프레스',reps:'10~15회',rest:75,label:'덤벨 대체'}],
    'ub-pallof':[{name:'사이드 플랭크',reps:'30~45초',rest:45,label:'맨몸 대체'}],
    'ua-rotator':[{name:'옆으로 누운 덤벨 외회전',reps:'12~15회',rest:45,label:'덤벨 대체'}]
  };
  return map[ex.id] || [];
}
function chooseSwap(name) {
  if (!pendingSwap) return;
  const key = overrideKey(pendingSwap.routineId, pendingSwap.exerciseId);
  if (name === '__reset') delete state.overrides[key];
  else {
    const base = ROUTINES[pendingSwap.routineId].exercises.find(ex=>ex.id===pendingSwap.exerciseId);
    const option = [base, base.noCable, ...genericAlternatives(base)].filter(Boolean).find(o=>o.name===name);
    if (option && name === base.name) delete state.overrides[key];
    else if (option) state.overrides[key] = { name:option.name, reps:option.reps || base.reps, rest:option.rest || base.rest, guide:option.guide || base.guide };
    else state.overrides[key] = { name, reps:base.reps, rest:base.rest, guide:base.guide };
  }
  saveState(); $('swapDialog').close(); pendingSwap=null; renderRoutine(); showToast('운동 구성을 저장했어요.');
}
function switchView(view) {
  document.querySelectorAll('.main-tab').forEach(btn=>btn.classList.toggle('active',btn.dataset.view===view));
  $('workoutView').classList.toggle('active-view',view==='workout');
  $('calendarView').classList.toggle('active-view',view==='calendar');
  if (view==='calendar') renderCalendar();
}
function renderCalendar() {
  const y=calendarCursor.getFullYear(), m=calendarCursor.getMonth();
  $('calendarMonthTitle').textContent = `${y}년 ${m+1}월`;
  const first = new Date(y,m,1); const start = new Date(y,m,1-first.getDay());
  let html='';
  for(let i=0;i<42;i++){
    const date = new Date(start.getFullYear(),start.getMonth(),start.getDate()+i); const key=localDateKey(date);
    const has=state.logs.some(log=>log.date===key); const muted=date.getMonth()!==m;
    html += `<button class="calendar-day ${muted?'muted':''} ${has?'has-log':''} ${key===selectedDate?'selected':''}" data-date="${key}">${date.getDate()}</button>`;
  }
  $('calendarDays').innerHTML=html;
  $('calendarDays').querySelectorAll('[data-date]').forEach(btn=>btn.addEventListener('click',()=>{selectedDate=btn.dataset.date; renderCalendar();}));
  const prefix=`${y}-${String(m+1).padStart(2,'0')}`; const logs=state.logs.filter(log=>log.date.startsWith(prefix));
  $('calendarTotal').textContent=formatDuration(logs.reduce((s,l)=>s+l.durationMs,0));
  $('calendarSessions').textContent=`운동 기록 ${logs.length}회`;
  const dayLogs=state.logs.filter(log=>log.date===selectedDate);
  $('selectedDateTitle').textContent=`${parseDateKey(selectedDate).getMonth()+1}월 ${parseDateKey(selectedDate).getDate()}일`;
  $('selectedDateDuration').textContent=dayLogs.length ? `총 ${formatDuration(dayLogs.reduce((s,l)=>s+l.durationMs,0))}` : '기록이 없어요';
  $('dayLogList').innerHTML=dayLogs.length ? dayLogs.map(log=>{
    const records = Array.isArray(log.setRecords) ? log.setRecords : [];
    const grouped = records.reduce((acc, record) => { const key = record.exerciseName || record.exerciseId || '운동'; (acc[key] ||= []).push(record); return acc; }, {});
    const details = records.length ? `<details class="log-set-details"><summary>세트별 중량 기록 보기 (${records.length}세트)</summary>${Object.entries(grouped).map(([name, sets])=>`<div class="log-exercise-detail"><strong>${escapeHtml(name)}</strong><span>${sets.map(set=>`${set.setNumber}세트 ${set.weightKg === null || set.weightKg === undefined ? '중량 미입력' : `${Number(set.weightKg).toLocaleString('ko-KR')}kg`}`).join(' · ')}</span></div>`).join('')}</details>` : '';
    return `<article class="log-item log-item-expanded"><div class="log-item-top"><div><strong>${escapeHtml(log.title)}</strong><br><span>${log.completedExercises || 0}개 종목 완료</span></div><strong>${formatDuration(log.durationMs)}</strong></div>${details}<div class="log-item-actions"><button class="mini-button danger-outline" data-delete-log="${escapeAttr(log.id)}">이 기록 삭제</button></div></article>`;
  }).join('') : '<div class="empty-state">선택한 날짜에 저장된 운동 기록이 없어요.</div>';
  $('dayLogList').querySelectorAll('[data-delete-log]').forEach(btn => btn.addEventListener('click', () => deleteWorkoutLog(btn.dataset.deleteLog)));
}
function deleteWorkoutLog(logId) {
  const log = state.logs.find(item => item.id === logId);
  if (!log) return;
  if (!confirm(`${log.date} ${log.title} 운동 기록을 삭제할까요? 삭제한 기록은 복구할 수 없어요.`)) return;
  state.logs = state.logs.filter(item => item.id !== logId);
  saveState(); renderCalendar();
  showToast('운동 기록을 삭제했어요.');
}
function openSettings() {
  $('gymSelect').value=state.gym; $('defaultRest').value=String(state.defaultRest||75); $('wakeLockToggle').checked=state.wakeLock;
  $('notificationBtn').textContent=('Notification' in window && Notification.permission==='granted')?'알림 허용됨':'알림 허용';
  $('settingsDialog').showModal();
}
function exportData() {
  const blob=new Blob([JSON.stringify({exportedAt:new Date().toISOString(),state},null,2)],{type:'application/json'});
  const url=URL.createObjectURL(blob); const a=document.createElement('a'); a.href=url; a.download=`hybrid-training-backup-${localDateKey(new Date())}.json`; a.click(); URL.revokeObjectURL(url); showToast('운동 기록 백업 파일을 만들었어요.');
}
function clearData() {
  if(!confirm('운동 기록, 진행 중인 운동, 설정을 모두 삭제할까요? 이 작업은 되돌릴 수 없어요.')) return;
  localStorage.removeItem(STORAGE_KEY); state=loadState(); selectedRoutine='upperA'; saveState(); renderRoutine(); renderCalendar(); $('settingsDialog').close(); showToast('모든 앱 데이터를 삭제했어요.');
}
function init() {
  document.querySelectorAll('.routine-tab').forEach(btn=>btn.addEventListener('click',()=>{selectedRoutine=btn.dataset.routine;renderRoutine();}));
  document.querySelectorAll('.main-tab').forEach(btn=>btn.addEventListener('click',()=>switchView(btn.dataset.view)));
  document.querySelectorAll('[data-close]').forEach(btn=>btn.addEventListener('click',()=>$(btn.dataset.close).close()));
  $('settingsBtn').addEventListener('click',openSettings);
  $('gymSelect').addEventListener('change',e=>{state.gym=e.target.value;saveState();renderRoutine();showToast('헬스장 환경에 맞게 운동 구성을 바꿨어요.');});
  $('defaultRest').addEventListener('change',e=>{state.defaultRest=Number(e.target.value);saveState();});
  $('wakeLockToggle').addEventListener('change',e=>{state.wakeLock=e.target.checked;saveState();if(!state.wakeLock)releaseWakeLock();else if(state.session)requestWakeLock();});
  $('notificationBtn').addEventListener('click',requestNotificationPermission);
  $('exportBtn').addEventListener('click',exportData); $('clearDataBtn').addEventListener('click',clearData);
  $('startWorkoutBtn').addEventListener('click',()=>state.session?resumeWorkout():startWorkout());
  $('resumeSessionBtn').addEventListener('click',resumeWorkout);
  $('completeSetBtn').addEventListener('click',completeSet); $('skipRestBtn').addEventListener('click',skipRest);
  $('pauseWorkoutBtn').addEventListener('click',pauseWorkout); $('finishWorkoutBtn').addEventListener('click',finishWorkout);
  $('setWeightInput').addEventListener('input', e => { setCurrentWeight(e.target.value); persistSession(); });
  $('setWeightInput').addEventListener('change', () => persistSession());
  $('prevMonthBtn').addEventListener('click',()=>{calendarCursor=new Date(calendarCursor.getFullYear(),calendarCursor.getMonth()-1,1);renderCalendar();});
  $('nextMonthBtn').addEventListener('click',()=>{calendarCursor=new Date(calendarCursor.getFullYear(),calendarCursor.getMonth()+1,1);renderCalendar();});
  if ('serviceWorker' in navigator && (location.protocol==='https:' || location.hostname==='localhost')) {
    navigator.serviceWorker.register('./sw.js').then(reg=>{swRegistration=reg;}).catch(err=>console.warn('Service worker registration failed',err));
  }
  document.addEventListener('visibilitychange',onVisibilityChange);
  window.addEventListener('pageshow',()=>{processExpiredRest();if(state.session)renderRoutine();});
  window.addEventListener('pagehide',()=>{saveState();});
  if(state.session){processExpiredRest();startTicker();}
  renderRoutine();renderSummary();renderCalendar();
}
init();
