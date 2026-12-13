import snapbackIcon from '../../assets/snapback_icon.png';
import snapbackDesignB3 from '../../assets/snapback_design_B3.png';
import snapbackLiveDesktop from '../../assets/snapback_live_desktop.png';
import snapbackProtoHomeUi from '../../assets/snapback_proto_home_ui.png';
import snapbackProtoChat from '../../assets/snapback_proto_chat.png';
import snapbackProtoResult from '../../assets/snapback_proto_result.png';

export const snapback = {
  id: 'snapback',
  title: '스냅백 (Snapback): 기억 기반 대화형 AI 스마트 갤러리',
  subtitle: '2026-2학기 AI융합캡스톤디자인 전공과제 · 창의융합경진대회 금상 수상작 | 기억 기반 대화형 AI 스마트 갤러리 (iOS & 웹)',
  tags: ['창의융합경진대회 금상', 'AI융합캡스톤디자인', 'Flutter 3.50', 'OpenAI gpt-4o-mini', 'Embeddings', 'AI-UX'],
  period: '2026.09 - 2026.12',
  author: '이주형 (Joohyoung Yi)',
  affiliation: '서강대학교 (Sogang University)',
  course: '2026-2학기 AI융합캡스톤디자인 (전공과제)',
  team: '이주형, 추예진, 배나현, AKBI (4인 팀)',
  award: '2026-2학기 창의융합경진대회 금상 수상',
  page: 'https://snapback-virid.vercel.app',
  link: 'https://github.com/meisteryi/Snapback',
  featuredImage: snapbackIcon,
  abstract: `**2026-2학기 AI융합캡스톤디자인** 전공과제(팀원: 이주형·추예진·배나현·AKBI)로 기획·개발하여 **2026-2학기 창의융합경진대회 금상을 수상**한 **기억 기반 대화형 스마트 갤러리 'Snapback'**입니다. 수천 장의 사진 속에서 날짜·장소가 기억나지 않는 장면을 **"비 오는 날 창가에서 먹은 디저트"**처럼 자연어로 설명하면 AI가 사진을 찾아줍니다. Flutter 3.50 기반 iOS 네이티브 앱(백그라운드 처리 · Live Activity 다이내믹 아일랜드)과 Vercel 웹 앱을 동시 지원하며, **4대 관점 AI 사진 분석(512px 배치 + 1280px 정밀 재분석)**, **OpenAI Chat + Embeddings 하이브리드 선별**, **'대기 → 2회 확인 확정' 2단계 기억 학습**, **의도 분석→사진별 판정→리뷰 후보 3단계 AI 앨범**, **월간 리캡(Monthly Recap)**, 그리고 사진 원본을 외부에 저장하지 않는 **프라이버시 우선 아키텍처**를 구현했습니다.`,
  sections: {
    introduction:
      '2026-2학기 AI융합캡스톤디자인 수업에서 이주형, 추예진, 배나현, AKBI 4인이 한 팀으로 수행해 창의융합경진대회 금상을 수상한 프로젝트입니다. 스마트폰 갤러리에 사진이 수천 장 쌓이면서 스크롤이나 날짜·폴더 기반 탐색으로는 원하는 장면을 찾기 어렵고, 스크린샷·문서 속 정보는 다시 꺼내보기 힘듭니다. Snapback은 사용자가 기억나는 단편적인 문장만으로 사진을 찾고, AI가 후보를 좁히는 질문("질문 한 번 더하기")을 던져 목표 사진을 정확히 찾아내며, 그 사진에서 추억·장소·문서 기록, 월간 리캡, AI 앨범 생성까지 자연스럽게 이어지는 스마트 갤러리 프로덕트입니다.',
    methodology: [
      {
        title: '4대 관점 AI 사진 분석 & 2단계 해상도·임베딩 하이브리드 파이프라인',
        desc: 'OpenAI gpt-4o-mini(서버 전용 호출)를 연동해 시각(피사체·옷차림·배경), 의미(유형·출처·요약), 정보 추출(문서·영수증 텍스트), 라이프로깅(검색 키워드)의 4가지 관점으로 사진을 구조화해 기기 내 텍스트 DB에 저장합니다. 1차 512px 배치 분석(iOS 5장, 웹 2장)과 글자 많은 이미지 1280px 정밀 재분석을 결합하고, OpenAI Embeddings 기반 하이브리드 선별(/api/embed)로 대용량 갤러리 탐색 효율을 높였습니다.'
      },
      {
        title: '대화형 기억 검색 & 2단계 검증 기반 기억 학습 (Memory Learning)',
        desc: '기억 문장 입력 시 상위 30개 후보 내에서 변별력이 가장 높은 질문 1개를 AI가 생성해 후보를 좁혀갑니다. 사용자가 "맞아요"로 찾은 사진에는 당시 문장에서 사진 정보와 모순되지 않는 단어만 추출해 \'대기\' 키워드로 저장하고, 다른 검색에서 재등장해 두 번 확인될 때만 \'확정\' 키워드로 승격시켜 잘못된 기억 오염을 원천 차단합니다.'
      },
      {
        title: '결정론적 일관성 & AI 앨범 3단계 구조(의도 분석 → 사진별 판정 → 리뷰 후보) + 월간 리캡',
        desc: 'temperature 0 + seed 고정 및 서버 근거 단어 검증으로 환각(Hallucination)을 방지했습니다. AI 앨범 생성은 ① 요청 의도 분석(행정동·기간 확장) → ② 사진별 정밀 판정 → ③ 사용자 리뷰 후보 선택의 3단계 파이프라인으로 고도화했으며, 월별 사진과 기록을 모아 회고하는 월간 리캡(Monthly Recap) 화면까지 구축했습니다.'
      },
      {
        title: '프라이버시 우선 보안 & B3 화이트 오렌지 UI / iOS 백그라운드 & Live Activity',
        desc: '사진 원본은 복사·업로드하지 않고 분석용 축소본만 전송하며, OpenAI store: false, PII 마스킹, 좌표 대신 시·구·동 주소 전송, 앨범 잠금(salt + SHA-256 해시)을 적용했습니다. 디자인 B3(#F26B1D, 캐릭터 \'찰칵이\')와 iOS 백그라운드 분석 태스크, 잠금화면·다이내믹 아일랜드 Live Activity까지 구현했습니다.'
      }
    ],
    results: [
      {
        title: '라이브 웹 서비스(Vercel) 온보딩 & 브랜드 디자인 시스템(B3)',
        desc: '2026-2학기 AI융합캡스톤디자인 전공과제(이주형·추예진·배나현·AKBI)로 출품하여 창의융합경진대회 금상을 수상했습니다. 실제 배포된 Flutter 웹 앱(snapback-virid.vercel.app)의 시작 화면과 카메라 캐릭터 \'찰칵이\', 화이트 오렌지(#F26B1D) B3 디자인 시스템을 완성했습니다.',
        figs: [snapbackLiveDesktop, snapbackDesignB3],
        captions: [
          '그림 1: Vercel 라이브 배포 웹 앱(snapback-virid.vercel.app) 온보딩 실행 화면',
          '그림 2: Snapback 디자인 B3 (화이트 오렌지) UI/UX 시스템 시안'
        ]
      },
      {
        title: '모바일 홈 갤러리 & 실시간 AI 사진 분석 진행 카드 UI',
        desc: '월별 3열 사진 그리드, 자연어 검색바와 추천 칩("비 오는 날 카페", "노을 진 강가"), 그리고 다른 기능을 탐색하면서도 진행률을 확인할 수 있는 플로팅 AI 분석 카드(42 / 300장 · 14%)를 구현했습니다.',
        figs: [snapbackProtoHomeUi],
        captions: ['그림 3: Snapback 모바일 홈 화면, 월별 갤러리 및 플로팅 AI 분석 진행 카드']
      },
      {
        title: '대화형 기억 검색 ("질문 한 번 더하기") & 단서 매칭 결과 화면',
        desc: '사용자가 입력한 기억 문장에서 상위 후보를 가장 잘 가르는 질문 1개를 AI가 생성해 후보를 좁히고, 최종 검색 결과에서 일치 확률(92%)과 매칭된 단서(✓ 비 오는 날 ✓ 창가 ✓ 디저트)를 직관적으로 제시합니다.',
        figs: [snapbackProtoChat, snapbackProtoResult],
        captions: [
          '그림 4: 후보 128장을 좁히는 AI 대화형 추가 질문 인터페이스',
          '그림 5: 일치 확률 및 매칭 단서(✓)가 시각화된 기억 검색 결과 화면'
        ]
      }
    ],
    conclusion: 'Snapback은 단순한 이미지 태깅을 넘어, 인간의 불완전한 기억 단서를 AI의 다단계 질의응답과 2단계 키워드 학습으로 보완하는 새로운 갤러리 탐색 패러다임을 구현했습니다. iOS 네이티브(Flutter + Live Activity)와 Vercel 웹을 아우르는 실사용 프로덕트 완성도와 엄격한 프라이버시·할루시네이션 방어 설계를 통해 실용적인 AI 프로덕트 엔지니어링 역량을 입증했습니다.'
  }
};
