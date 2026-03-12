<?php

namespace Database\Seeders;

// use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // 1. Create Admin
        \App\Models\User::create([
            'name' => 'Gudang Pusat (Admin)',
            'email' => 'admin@vacezmart.com',
            'password' => bcrypt('password'),
            'role' => 'admin',
        ]);

        // 2. Create Branches
        $jakarta = \App\Models\Branch::create(['name' => 'Cabang Jakarta', 'address' => 'Jl. Sudirman No. 10, Jakarta']);
        $bandung = \App\Models\Branch::create(['name' => 'Cabang Bandung', 'address' => 'Jl. Asia Afrika No. 5, Bandung']);
        $tangerang = \App\Models\Branch::create(['name' => 'Cabang Tangerang', 'address' => 'Jl. Serpong No. 8, Tangerang']);

        // 3. Create Branch Users
        $branchUsers = [
            ['name' => 'Admin Jakarta', 'email' => 'jakarta@vacezmart.com', 'branch_id' => $jakarta->id],
            ['name' => 'Admin Bandung', 'email' => 'bandung@vacezmart.com', 'branch_id' => $bandung->id],
            ['name' => 'Admin Tangerang', 'email' => 'tangerang@vacezmart.com', 'branch_id' => $tangerang->id],
        ];

        foreach ($branchUsers as $u) {
            \App\Models\User::create([
                'name' => $u['name'],
                'email' => $u['email'],
                'password' => bcrypt('password'),
                'role' => 'branch',
                'branch_id' => $u['branch_id'],
            ]);
        }

        // 4. Create Initial Products
        $products = [
            ['name' => 'Beras Premium 5kg', 'price' => 75000, 'stock' => 500],
            ['name' => 'Minyak Goreng 2L', 'price' => 35000, 'stock' => 200],
            ['name' => 'Gula Pasir 1kg', 'price' => 16000, 'stock' => 300],
            ['name' => 'Sabun Mandi 4pk', 'price' => 22000, 'stock' => 150],
            ['name' => 'Mie Instan (Kardus)', 'price' => 115000, 'stock' => 100],
        ];

        foreach ($products as $p) {
            $product = \App\Models\Product::create([
                'name' => $p['name'],
                'price' => $p['price'],
                'description' => 'Produk tersedia untuk distribusi'
            ]);

            \App\Models\WarehouseStock::create([
                'product_id' => $product->id,
                'stock' => $p['stock'],
            ]);

            // Give some initial stock to branches for demo
            \App\Models\BranchStock::create(['branch_id' => $jakarta->id, 'product_id' => $product->id, 'stock' => 20]);
            \App\Models\BranchStock::create(['branch_id' => $bandung->id, 'product_id' => $product->id, 'stock' => 15]);
            \App\Models\BranchStock::create(['branch_id' => $tangerang->id, 'product_id' => $product->id, 'stock' => 10]);
        }
    }
}
