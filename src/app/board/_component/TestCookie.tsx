"use client";
import React from "react";
import Col from "@/components/layout/Col";
import Row from "@/components/layout/Row";
import { createTestCookie, getTestCookie } from "@/service/testService";

export default function TestCookie() {
  async function handleCookieFind() {
    const data = await getTestCookie();
    console.log(data);
  }

  async function handleCookieCreate() {
    const data = await createTestCookie();
    console.log(data);
  }

  return (
    <Col className="w-full gap-3 bg-green-300 px-3 py-3">
      <Row className="gap-3">
        <button
          className="w-full rounded bg-green-200 hover:bg-green-100 focus:outline-none"
          onClick={() => handleCookieFind()}
        >
          Cookie Find TEST
        </button>

        <button
          className="w-full rounded bg-green-200 hover:bg-green-100 focus:outline-none"
          onClick={() => handleCookieCreate()}
        >
          Cookie Create TEST
        </button>
      </Row>
    </Col>
  );
}
