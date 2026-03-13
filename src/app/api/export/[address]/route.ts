import { NextRequest, NextResponse } from "next/server";
import { isValidEthAddress } from "@/lib/ethereum";
import { fetchWalletData } from "@/lib/opensea";

export async function GET(
  request: NextRequest,
  { params }: { params: { address: string } }
) {
  const { address } = params;

  if (!isValidEthAddress(address)) {
    return NextResponse.json(
      { error: "Invalid Ethereum address" },
      { status: 400 }
    );
  }

  try {
    const data = await fetchWalletData(address);
    return new NextResponse(JSON.stringify(data, null, 2), {
      headers: {
        "Content-Type": "application/json",
        "Content-Disposition": `attachment; filename="opensea-stats-${address}.json"`,
      },
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json(
      { error: `Failed to export: ${message}` },
      { status: 500 }
    );
  }
}
