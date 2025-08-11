import { Box, Text } from "@chakra-ui/react";
import { useNavigate } from "react-router-dom";

export function Header() {
  const navigate = useNavigate();
  return (
    <Box as="header" bg="teal.500" py={4} px={8} color="white" boxShadow="md">
      <Text
        fontSize="1xl"
        fontWeight="bold"
        letterSpacing="wide"
        cursor="pointer"
        onClick={() => navigate("/orders")}
      >
        ギフト承りサポートツール
      </Text>
    </Box>
  );
}
