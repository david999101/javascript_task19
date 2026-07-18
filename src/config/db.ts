import mongoose from 'mongoose';

export const connectDB = async () => {
    try {
        const atlasURI = process.env.MONGO_URL;

        if (!atlasURI) {
            throw new Error('შეცდომა: MONGO_URL არ არის განსაზღვრული .env ფაილში!');
        }

        await mongoose.connect(atlasURI);
        console.log('ონლაინ MongoDB (Atlas) წარმატებით დაუკავშირდა!');
    } catch (error) {
        console.error('ბაზასთან დაკავშირების შეცდომა:', error);
        process.exit(1);
    }
};