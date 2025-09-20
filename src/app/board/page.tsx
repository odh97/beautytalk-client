import React from "react";
import BoardStore from "@/app/board/_component/BoardStore";
import StudyRoom from "@/app/board/_component/StudyRoom";
import Contents from "@/components/layout/Contents";
import Row from "@/components/layout/Row";
import TestRoom from "@/app/board/_component/TestRoom";
import TestCookie from "@/app/board/_component/TestCookie";

export default function Page() {
  return (
    <Row className={"justify-center"}>
      <Contents className="gap-3">
        <BoardStore />
        <TestRoom />
        <TestCookie />
      </Contents>
    </Row>
  );
}
