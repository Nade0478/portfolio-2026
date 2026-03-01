<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Facades\Route;



Route::post('/contact', function (Request $request) {
    $data = $request->validate([
        'name' => 'required',
        'email' => 'required|email',
        'message' => 'required'
    ]);

    Mail::raw(
        "Nom : {$data['name']}\nEmail : {$data['email']}\nMessage : {$data['message']}",
        function ($msg) use ($data) {
            $msg->to('tonemail@gmail.com')->subject('Nouveau message depuis ton portfolio');
        }
    );

    return response()->json(['success' => true]);
});
