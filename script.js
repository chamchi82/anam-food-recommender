const restaurants = [
  {
    name: "고른햇살",
    category: "한식",
    price: "1만원 이하",
    purpose: ["혼밥", "친구와 식사"],
    menu: "참치김밥, 라볶이",
    reason: "양이 많고 가성비가 좋은 안암 대표 분식집"
  },
  {
    name: "용초수",
    category: "중식",
    price: "1만원 이하",
    purpose: ["혼밥", "친구와 식사"],
    menu: "계란토마토밥, 꿔바로우",
    reason: "안암 대표 가성비 중국집"
  },
  {
    name: "백소정",
    category: "일식",
    price: "1~2만원",
    purpose: ["혼밥", "친구와 식사"],
    menu: "마제소바, 돈카츠",
    reason: "안암 본점으로 유명한 일식 맛집"
  },
  {
    name: "야마토텐동",
    category: "일식",
    price: "1~2만원",
    purpose: ["친구와 식사", "데이트"],
    menu: "텐동",
    reason: "분위기 좋은 텐동 맛집"
  },
  {
    name: "일곱평",
    category: "양식",
    price: "1~2만원",
    purpose: ["친구와 식사", "데이트"],
    menu: "파스타, 리조또",
    reason: "분위기 좋은 한옥 양식집"
  },
  {
    name: "어흥식당",
    category: "양식",
    price: "1~2만원",
    purpose: ["혼밥", "친구와 식사"],
    menu: "스테이크, 함박",
    reason: "고기와 밥을 푸짐하게 먹을 수 있음"
  },
  {
    name: "토로생선구이",
    category: "한식",
    price: "1~2만원",
    purpose: ["혼밥", "친구와 식사"],
    menu: "고등어구이, 알곤이탕",
    reason: "건강한 한식 한 상"
  },
  {
    name: "미식본좌",
    category: "한식",
    price: "1~2만원",
    purpose: ["친구와 식사", "데이트"],
    menu: "토마토 치즈 고기 덮밥",
    reason: "색다른 퓨전 한식"
  },
  {
    name: "스타벅스 안암역점",
    category: "카페",
    price: "1만원 이하",
    purpose: ["혼밥", "친구와 식사", "데이트"],
    menu: "커피, 디저트",
    reason: "과제하거나 이야기하기 좋은 카페"
  }
];

function recommend() {
  const category =
    document.getElementById("category").value;
  const price =
    document.getElementById("price").value;
  const purpose =
    document.getElementById("purpose").value;

  if (!category || !price || !purpose) {
    document.getElementById("result").innerHTML =
      "⚠️ 모든 조건을 선택해주세요.";
    return;
  }

  const list = restaurants.filter(
    r =>
      r.category === category &&
      r.price === price &&
      r.purpose.includes(purpose)
  );

  if (list.length === 0) {
    document.getElementById("result").innerHTML =
      "😥 조건에 맞는 식당이 없습니다.";
    return;
  }

  const food = list[0];

  document.getElementById("result").innerHTML = `
    <div class="card">
      <h3>${food.name}</h3>
      <p><b>대표 메뉴</b><br>${food.menu}</p>
      <p><b>추천 이유</b><br>${food.reason}</p>
    </div>
  `;
}

function randomRecommend() {
  const food =
    restaurants[
      Math.floor(Math.random() * restaurants.length)
    ];

  document.getElementById("result").innerHTML = `
    <div class="card">
      <h3>${food.name}</h3>
      <p><b>대표 메뉴</b><br>${food.menu}</p>
      <p><b>추천 이유</b><br>${food.reason}</p>
    </div>
  `;
}