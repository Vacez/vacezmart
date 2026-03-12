<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Product extends Model
{
    use HasFactory;

    protected $fillable = ['code', 'barcode', 'name', 'description', 'price', 'image'];

    public function warehouseStock()
    {
        return $this->hasOne(WarehouseStock::class);
    }

    public function branchStocks()
    {
        return $this->hasMany(BranchStock::class);
    }

    public function restockRequests()
    {
        return $this->hasMany(RestockRequest::class);
    }
}
