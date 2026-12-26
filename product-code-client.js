// Loads the product-code to product-name lookup used by invoice imports.
async function loadProductCodesFromSupabase() {
    if (!isSupabaseReady()) return {};
    const { data, error } = await supabaseClient
        .from('products')
        .select('company_name, product_name, product_code');
    if (error) throw error;
    const lookup = {};
    (data || []).forEach(row => {
        if (row.product_code == null || String(row.product_code).trim() === '') return;
        const raw = String(row.product_code).trim().replace(/\\.0$/, '');
        const code = /^\\d+$/.test(raw) ? raw.replace(/^0+(?=\\d)/, '') : raw.toUpperCase();
        if (!lookup[row.company_name]) lookup[row.company_name] = {};
        lookup[row.company_name][code] = row.product_name;
    });
    return lookup;
}
