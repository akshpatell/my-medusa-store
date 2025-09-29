import { MedusaRequest, MedusaResponse } from "@medusajs/framework";

export async function PUT(
	req: MedusaRequest<{
		metadata: {
			color1: string;
			color2: string;
			thumbnail: string;
		};
	}>,
	res: MedusaResponse
): Promise<void> {
	console.log("body:::::::::::::", req.body, req.params.optionValueId);
	const id = req.params.optionValueId;
	if (id) {
		const optionValueService = req.scope.resolve("product");
		const optvalueList = await optionValueService.listProductOptionValues();
		console.log("optvalueList", { optvalueList });
		// @ts-ignore
		const updatedValue = await optionValueService.updateProductOptionValues(id, {


			...req.body,
		});
		console.log("updatedValue", { updatedValue });
		res.send({ data: updatedValue });
		return;
	}
	res.sendStatus(400).json({ message: "id is required" });
	return;
}
