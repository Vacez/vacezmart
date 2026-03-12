<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Branch;
use App\Models\Product;
use App\Models\WarehouseStock;
use App\Models\BranchStock;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\DB;

class BranchController extends Controller
{
    public function index()
    {
        return Inertia::render('Admin/Branches/Index', [
            'branches' => Branch::all(),
            'products' => Product::with('warehouseStock')->get(),
        ]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'address' => 'required|string',
        ]);

        Branch::create($request->only('name', 'address'));

        return redirect()->back()->with('message', 'Cabang baru berhasil ditambahkan.');
    }

    public function show(Branch $branch)
    {
        return Inertia::render('Admin/Branches/Show', [
            'branch' => $branch->load('stocks.product'),
            'products' => Product::with('warehouseStock')->get(),
        ]);
    }

    public function addStock(Request $request, Branch $branch)
    {
        $request->validate([
            'product_id' => 'required|exists:products,id',
            'quantity' => 'required|integer|min:1',
        ]);

        $warehouseStock = WarehouseStock::where('product_id', $request->product_id)->first();

        if (!$warehouseStock || $warehouseStock->stock < $request->quantity) {
            return redirect()->back()->withErrors(['quantity' => 'Stok di pusat tidak mencukupi atau produk belum memiliki stok di pusat.']);
        }

        DB::transaction(function () use ($request, $branch, $warehouseStock) {
            // Deduct from warehouse
            $warehouseStock->decrement('stock', $request->quantity);

            // Add to branch
            $branchStock = BranchStock::firstOrCreate(
                ['branch_id' => $branch->id, 'product_id' => $request->product_id],
                ['stock' => 0]
            );
            $branchStock->increment('stock', $request->quantity);
        });

        return redirect()->back()->with('message', 'Stok berhasil ditambahkan ke cabang.');
    }

    public function update(Request $request, Branch $branch)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'address' => 'required|string',
        ]);

        $branch->update($request->only('name', 'address'));

        return redirect()->back()->with('message', 'Data cabang berhasil diperbarui.');
    }

    public function destroy(Branch $branch)
    {
        $branch->delete();
        return redirect()->back()->with('message', 'Cabang berhasil dihapus.');
    }
}
