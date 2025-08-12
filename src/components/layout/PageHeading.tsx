import { Box, Heading } from "@chakra-ui/react";
import { useLocation } from "react-router-dom";

export function PageHeading() {
  const location = useLocation();
  let title = "";
  if (location.pathname === "/orders") {
    title = "注文商品一覧";
  } else if (location.pathname === "/orders/new") {
    title = "注文商品追加";
  } else if (/^\/orders\/[^/]+$/.test(location.pathname)) {
    title = "注文商品編集";
  } else if (location.pathname === "/example") {
    title = "申込票お手本";
  } else {
    title = "注文商品";
  }
  return (
    <Box pt={6}>
      <Heading as="h1" size="lg" mb={4}>
        {title}
      </Heading>
    </Box>
  );
}
