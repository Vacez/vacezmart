<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\RestockRequest;
use App\Models\WarehouseStock;
use App\Models\BranchStock;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\DB;

class RestockController extends Controller
{
    public function index()
    {
        return Inertia::render('Admin/Restock/Index', [
            'requests' => RestockRequest::with(['branch', 'product'])->orderBy('created_at', 'desc')->get(),
        ]);
    }

    public function approve(RestockRequest $request)
    {
        $warehouseStock = WarehouseStock::where('product_id', $request->product_id)->first();

        if (!$warehouseStock || $warehouseStock->stock < $request->quantity) {
            return redirect()->back()->with('error', 'Stok pusat tidak mencukupi untuk memenuhi permintaan ini.');
        }

        DB::transaction(function () use ($request, $warehouseStock) {
            // Deduct from warehouse
            $warehouseStock->decrement('stock', $request->quantity);

            // Add to branch
            $branchStock = BranchStock::firstOrCreate(
                ['branch_id' => $request->branch_id, 'product_id' => $request->product_id],
                ['stock' => 0]
            );
            $branchStock->increment('stock', $request->quantity);

            $request->update(['status' => 'approved']);
        });

        return redirect()->back()->with('message', 'Permintaan disetujui, stok telah dipindahkan ke cabang.');
    }

    public function reject(RestockRequest $request)
    {
        $request->update(['status' => 'rejected']);
        return redirect()->back()->with('message', 'Request rejected.');
    }
}
