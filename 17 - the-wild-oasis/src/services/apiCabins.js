import supabase, { supabaseUrl } from './supabase';

export async function getCabins() {
    const { data, error } = await supabase.from('cabins').select('*');

    if (error) throw new Error(error.message);

    return data;
}

export async function upsertCabin(cabinData, id = null) {
    const hasImagePath = typeof cabinData.image === 'string';

    const imageName = `${Math.random()}-${cabinData.image.name}`.replaceAll('/', '');
    const imagePath = hasImagePath
        ? cabinData.image
        : `${supabaseUrl}/storage/v1/object/public/cabin-images/${imageName}`;

    // https://rjuphataieuslgzdkhjb.supabase.co/storage/v1/object/public/cabin-images/cabin-004.jpg

    // Create Or Update Cabin
    let query = supabase.from('cabins');
    const dataToSend = { ...cabinData, image: imagePath };

    // Create
    if (!id) query = query.insert([dataToSend]);
    // Update
    else query = query.update(dataToSend).eq('id', id);

    const { data, error } = await query.select().single();

    if (error) throw new Error(error.message);

    // Upload Image
    if (!hasImagePath) {
        const { error: storageError } = await supabase.storage
            .from('cabin-images')
            .upload(imageName, cabinData.image);

        // Delete the cabin if there was an error uploading image
        if (storageError) {
            await deleteCabin(data.id);

            throw new Error(storageError);
        }
    }

    return data;
}

export async function deleteCabin(id) {
    const { data, error } = await supabase.from('cabins').delete().eq('id', id);

    if (error) throw new Error(error.message);

    return data;
}
