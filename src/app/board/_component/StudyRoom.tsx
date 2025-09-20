"use client";
import React, { useEffect, useRef, useState } from "react";
import useBearStore from "@/store/userStore";
import Image from "next/image";
import { getPicsumImages } from "@/service/imageService";
import { useQuery, QueryClient } from "@tanstack/react-query";
import Col from "@/components/layout/Col";
import Row from "@/components/layout/Row";

export default function StudyRoom() {
  const [order, setOrder] = useState(false); // “청소해주세요” (주문)
  const [brush, setBrush] = useState(false); // “빗자루”
  const [mop, setMop] = useState(false); // “걸레”
  const [talk, setTalk] = useState(false); // “다했어요” (말하기)
  const [clear, setClear] = useState(false); // “끝” (종료)

  function handleClean(
    setState: React.Dispatch<React.SetStateAction<boolean>>,
  ) {
    if (!order) {
      alert("청소를 먼저 시작해주세요!");
      return;
    }

    setState(true);
  }

  function handleTalkCheck() {
    if (!order) {
      alert("청소를 먼저 시작해주세요!");
      return;
    }

    if (!brush || !mop) {
      const text = !brush && !mop ? "빗자루와 걸레" : brush ? "걸레" : "빗자루";
      alert(`${text} 청소를 완료해주세요!`);
      return;
    }

    setTalk(true);
  }

  useEffect(() => {
    // 청소가 완료되면 선생님께 말하기
    if (order && brush && mop && talk) {
      setClear(true);
    }
  }, [talk]);

  return (
    <Col className="w-full gap-3 bg-green-300 px-3 py-3">
      <Row className="gap-3">
        <button
          className="w-full rounded bg-red-100"
          onClick={() => setOrder(true)}
        >
          청소 주문
        </button>
        <button
          className="w-full rounded bg-red-100"
          onClick={() => handleClean(setBrush)}
        >
          빗자루 완료
        </button>
        <button
          className="w-full rounded bg-red-100"
          onClick={() => handleClean(setMop)}
        >
          걸레 완료
        </button>
        <button
          className="w-full rounded bg-red-100"
          onClick={() => handleTalkCheck()}
        >
          다했어요
        </button>
      </Row>

      <Col className="gap-2">
        <p>{order ? "청소중...." : "청소 주문 전"}</p>
        <p>{order && (brush ? "빗자루 종료!" : "빗자루 진행중..")}</p>
        <p>{order && (mop ? "걸레 종료!" : "걸레 진행중..")}</p>
        <p>{order && (clear ? `청소 완료` : "청소 미완료")}</p>
      </Col>
    </Col>
  );
}

// ###코인피클 프로젝트에서 Slate 라이브러리를 이용한 텍스트 에디터의 기능 개선한 경험이 인상 깊었습니다.

// 문제점
// 기존 피드에서 구현되어 있던 Slate 에디터에서 지속적으로 나왔던 문제는 코인태그($)와 해시태그(#)를 사용할 때 문제가 있었습니다.
// 1. 코인태그($)는 코인 이름을 입력할 때마다 API 호출이 느린 문제와 내용 기반의 코인이 조회가 안될 때가 있었습니다.
// 2. 해시태그(#)는 해시태그를 사용해도 해당 피드가 검색이 안되는 문제가 있었습니다.

// 개선사항
// 커서 위치를 기준으로 단어에 코인태그($)와 해시태그(#)가 사용 중이라면 코인 정보를 조회하거나 다시 해시태그를 수정 및 입력 가능하게 수정했습니다.
// 코인태그($)는 추가로 전체 코인 3만여 개 정도의 데이터를 반복적으로 조회를 시도해서 15개의 코인만 보여주는 방식으로 수정하고 더보기 버튼을 추가했습니다.
// 해시태그(#)는 작성하면서 만들어진 해시태그들을 배열로 저장하고 조회가 가능한 형태로 만들었습니다.

// 유저가 해당 에디터를 사용하면서 나올 수 있는 다양한 상황(커서 위치, 입력한 단어 수정, 삭제 등)을 생각하고 Slate 공식문서를 참고하고 slate editor에서 제공하는 point, range, string 등을 이용해 개선했던 기억이 있습니다.

// 기존 컨텐츠들이 string으로 재가공해서 저장되고 있었는데 slate에서 제공하는 객체 형태로 저장하는 방식으로 바꾸면 나중에 확장성을 가져갈 수 있었는데 해결을 못해서 아쉬웠던 기억이 있습니다.

// ------------------------------------------------------------------------------------

// 🚩 [상황]
// 청소를 시작하는 알림과 동시에 학생들은 바닥을 “빗자루”로 쓸기 시작하고, 창문과 창틀을 “걸레”로 닦기 시작했어요.
// 빗자루가 끝났을 때 반장에게 말(talk) 을 해줘야 되고, 걸레가 끝났을 때도 반장에게 말(talk)을 해야됩니다.
// 두 가지가 끝났을 때, 반장은 선생님께 끝났다고 이야기를 할 예정이에요.

// 🚩 [규칙]
// useEffect, useRef, useCallback, useMemo 어떤 것을 사용해도 좋아요.
//   useEffect의 두번째 [] 내에는 한 가지의 변수만 설정할 수 있어요.
//   위 상황에 기재한 것처럼 5가지를 state로 선언하지 않고 바꿀 수 있어요.
//   각 상황별로 이벤트 처리는 버튼을 눌러서  진행되도록 “끝(clear)”을 제외한 4개를 버튼으로 만들어주세요.

// clear가 “true” 로 바뀔 수 있도록 여러분들이 도와주세요~!

// ------------------------------------------------------------------------------------

// 문제 #3. 어지러운 피자가게
// 피자가 너무 먹고 싶어 집 앞 피자가게를 갔는데, 사장님의 표정이 왔다갔다 하고 계십니다.
//
// 왜 그런지 사장님께 여쭈어봤어요.
//
// 주문이 많이 들어와서 좋다고 하지만,
// 피자를 만드는데 시간이 오래 걸려서 어떻게 할지 난감해 하고 있습니다.
//
// 1개의 피자를 만드는데 40분이 소요되는데, 주문이 들어온 것은 대량 주문으로 100건이 들어왔다고 합니다.
//
// 한번에 100개의 피자를 배달시켜야 되는데, 하나하나 만들자고 하니 4000분이 걸리고 어떻게하면 좋을지 난감해하고 있습니다.
// 여러분들의 힘으로 사장님을 도와드려야 될 것 같습니다.
