document.addEventListener('DOMContentLoaded', () => {
  // 모바일 메뉴 토글
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const nav = document.getElementById('nav');

  if (mobileMenuBtn && nav) {
    mobileMenuBtn.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('open');
      mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
    });

    nav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        nav.classList.remove('open');
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // 주요 업무 탭 필터
  const tabButtons = document.querySelectorAll('.tab-btn');
  const serviceCards = document.querySelectorAll('.service-card');

  tabButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const category = btn.dataset.category;

      tabButtons.forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');

      serviceCards.forEach((card) => {
        const match = category === 'all' || card.dataset.category === category;
        card.classList.toggle('hidden', !match);
      });
    });
  });

  // 등기번호 빠른 조회 안내
  const trackingInput = document.getElementById('trackingInput');
  const trackingBtn = document.getElementById('trackingBtn');
  const trackingResult = document.getElementById('trackingResult');

  function handleTracking() {
    const raw = (trackingInput?.value || '').replace(/\s+/g, '');
    if (!raw) {
      trackingResult.textContent = '등기번호 13자리를 입력해 주세요.';
      trackingResult.style.color = '#c2000f';
      return;
    }

    if (!/^\d{13}$/.test(raw)) {
      trackingResult.textContent = '등기번호는 숫자 13자리여야 합니다. (예: 6012345678901)';
      trackingResult.style.color = '#c2000f';
      return;
    }

    trackingResult.innerHTML = `입력하신 번호(<strong>${raw}</strong>)는 인터넷우체국 배송조회(epost.go.kr) 또는 고객센터(1588-1300)에서 실시간 확인하실 수 있습니다.`;
    trackingResult.style.color = '#1a2433';
  }

  if (trackingBtn) {
    trackingBtn.addEventListener('click', handleTracking);
  }
  if (trackingInput) {
    trackingInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') handleTracking();
    });
  }

  // FAQ 아코디언
  const accordionItems = document.querySelectorAll('.accordion-item');
  accordionItems.forEach((item) => {
    const btn = item.querySelector('.accordion-btn');
    btn?.addEventListener('click', () => {
      const isOpen = item.classList.toggle('open');
      btn.setAttribute('aria-expanded', String(isOpen));
    });
  });

  // 상세 안내 모달
  const detailData = {
    'post-domestic': {
      tag: '우편 서비스',
      title: '국내 우편 · 등기 안내',
      desc: '중요 서류나 법적 효력이 필요한 문서를 안전하게 전달하고 배달 기록을 남길 수 있습니다.',
      items: [
        '일반등기 / 익일특급: 배달 결과 조회 및 수취인 서명 확인',
        '내용증명: 동일 문서 3부 지참(발신인·수신인·우체국 보관용)',
        '접수 시간: 평일 09:00 ~ 18:00 (무인우편창구 07:00 ~ 23:30)'
      ]
    },
    'post-parcel': {
      tag: '우편 서비스',
      title: '우체국 택배 · 소포 안내',
      desc: '전국 어디서나 빠르고 안전하게 배송되는 우체국 소포·택배 서비스입니다.',
      items: [
        '창구 접수 시 무게·부피 기준 요금 적용 및 다량 발송 할인',
        '사천 지역 농수산물·신선식품은 아이스팩 포장 권장',
        '인터넷우체국(epost.go.kr)에서 방문택배 사전 예약 가능'
      ]
    },
    'post-ems': {
      tag: '우편 서비스',
      title: '국제우편 · EMS 안내',
      desc: '해외 주요 국가로 서류 및 물품을 신속하게 보내는 국제특급우편입니다.',
      items: [
        'EMS: 전 세계 주요 도시 3~7일 내외 특급 배송',
        '세관신고서(CN22/CN23) 영문 품목명·수량·가격 정확 기재 필수',
        '항공 금지 물품(배터리, 가연성 물질 등) 사전 확인 필요'
      ]
    },
    'bank-deposit': {
      tag: '우체국 예금',
      title: '우체국 예금 · 적금 안내',
      desc: '국가가 전액 지급을 보장하는 안전한 국영 금융 서비스입니다.',
      items: [
        '입출금 통장 개설, 정기예금·적금 가입 및 만기 해지',
        '우체국 체크카드 발급 및 모바일 앱(잇다) 연동',
        '금융 창구 운영시간: 평일 09:00 ~ 16:30 (실물 신분증 지참)'
      ]
    },
    'insurance-life': {
      tag: '우체국 보험',
      title: '우체국 보험 안내',
      desc: '국민의 건강과 노후를 위한 합리적인 보험 상품을 제공합니다.',
      items: [
        '건강·암·실손·어린이·연금보험 등 다양한 보장 상품 상담',
        '창구 및 모바일 앱을 통한 간편 보험금 청구 접수',
        '국가 보장 국영 보험으로 안정적인 지급 여력 유지'
      ]
    },
    'life-service': {
      tag: '생활 · 민원',
      title: '알뜰폰 · 민원우편 안내',
      desc: '일상에 필요한 통신 및 공공 민원 서비스를 우체국에서 편리하게 이용하세요.',
      items: [
        '우체국 알뜰폰: 다양한 제휴사 요금제 창구 비교 및 가입 대행',
        '수입인지·수입증지 판매 및 민원서류 우편 신청',
        '이사 시 기존 주소 우편물을 새 주소로 전달하는 주거이전 서비스'
      ]
    }
  };

  const modal = document.getElementById('detailModal');
  const modalTag = document.getElementById('modalTag');
  const modalTitle = document.getElementById('modalTitle');
  const modalDesc = document.getElementById('modalDesc');
  const modalList = document.getElementById('modalList');
  const modalClose = document.getElementById('modalClose');
  const modalConfirm = document.getElementById('modalConfirm');

  function closeModal() {
    modal.hidden = true;
  }

  document.querySelectorAll('.card-more-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const info = detailData[btn.dataset.detail];
      if (!info) return;

      modalTag.textContent = info.tag;
      modalTitle.textContent = info.title;
      modalDesc.textContent = info.desc;
      modalList.innerHTML = info.items.map((item) => `<li>${item}</li>`).join('');
      modal.hidden = false;
    });
  });

  modalClose?.addEventListener('click', closeModal);
  modalConfirm?.addEventListener('click', closeModal);
  modal?.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.hidden) closeModal();
  });
});
