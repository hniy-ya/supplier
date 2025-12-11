import { Sales } from "../modals/sales.js";
import { Shop } from "../modals/shop.js";

export async function addShop(req, res) {
    const { email, shopName, ownerName, address, phone, barcode } = req.body;

    if (!shopName || !ownerName || !address || !phone || !barcode) {
        return res.status(400).json({ message: "All fields are required" });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        return res.status(400).json({ message: "Invalid email format" });
    }

    const existingUser = await Shop.findOne({ email });
    if (existingUser) {
        return res.status(400).json({ message: "Email alredy exists,please use a different one" });
    }

    try {
        await Shop.create({
            email,
            shopName,
            ownerName,
            address,
            phone,
            barcode,

        });

        return res.status(201).json({ message: "Shop created successfully" });
    } catch (error) {
        console.log(error, "data base error");
    }
}

export async function getbarcode(req, res) {
    const{qrcode}=req.params;

    try {
        const scan=await Shop.findOne({barcode:qrcode});
        if(!scan){
            return res.status(404).json({message:"No shop found"})}
        return res.status(200).json(scan);
    } catch (error) {
        res.status(500).json({message:"Server error"})
        
    }

}

export async function createProduct(req,res){

    const{shopName ,phoneNumber, items,paymentMode,totalAmount}=req.body;
    if(!shopName|| !phoneNumber||!items|| !paymentMode || !totalAmount)
    {
        return res.status(400).json({message:"All fields are required"})
    }

    try {
        await Sales.create({
            shopName,
            phoneNumber,
          items,
            paymentMode,
            totalAmount


        })
        return res.status(201).json({ message: "Product created successfully" });
        
    } catch (error) {
        res.status(500).json({message:"Server error"})
        console.log(error);
        
        
    }

}
