package com.vincenzorpg.quest4eme;

import android.annotation.SuppressLint;
import android.app.Activity;
import android.content.Context;
import android.graphics.Color;
import android.net.ConnectivityManager;
import android.net.NetworkInfo;
import android.net.Uri;
import android.os.Bundle;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceError;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;

public class MainActivity extends Activity {

    private static final String APP_URL = "https://vincenzorpg.github.io/Titou/";
    private static final String LOCAL_FALLBACK = "file:///android_asset/www/index.html";
    private static final String ALLOWED_HOST = "vincenzorpg.github.io";

    private WebView webView;
    private boolean fellBackToLocal = false;

    @SuppressLint("SetJavaScriptEnabled")
    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);

        webView = new WebView(this);
        webView.setBackgroundColor(Color.parseColor("#0b0f19"));
        setContentView(webView);

        WebSettings settings = webView.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        settings.setDatabaseEnabled(true);
        settings.setAllowFileAccess(true);
        settings.setMediaPlaybackRequiresUserGesture(false);
        settings.setCacheMode(WebSettings.LOAD_DEFAULT);

        webView.setWebChromeClient(new WebChromeClient());
        webView.setWebViewClient(new WebViewClient() {
            @Override
            public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                Uri uri = request.getUrl();
                if (uri == null) return true;
                String scheme = uri.getScheme();
                String host = uri.getHost();
                // Autoriser UNIQUEMENT l'appli locale ou vincenzorpg.github.io (bloque tout le reste d'Internet !)
                if ("file".equals(scheme)) return false;
                if (("https".equals(scheme) || "http".equals(scheme)) && ALLOWED_HOST.equalsIgnoreCase(host)) {
                    return false;
                }
                return true; // Bloquer toute navigation externe (YouTube, Google, etc.)
            }

            @Override
            public void onReceivedError(WebView view, WebResourceRequest request, WebResourceError error) {
                if (request != null && request.isForMainFrame() && !fellBackToLocal) {
                    fellBackToLocal = true;
                    view.loadUrl(LOCAL_FALLBACK);
                }
            }
        });

        if (isOnline()) {
            webView.loadUrl(APP_URL);
        } else {
            fellBackToLocal = true;
            webView.loadUrl(LOCAL_FALLBACK);
        }
    }

    private boolean isOnline() {
        try {
            ConnectivityManager cm = (ConnectivityManager) getSystemService(Context.CONNECTIVITY_SERVICE);
            if (cm == null) return true;
            NetworkInfo info = cm.getActiveNetworkInfo();
            return info != null && info.isConnected();
        } catch (Exception e) {
            return true;
        }
    }

    @Override
    public void onBackPressed() {
        if (webView != null && webView.canGoBack()) {
            webView.goBack();
        } else {
            super.onBackPressed();
        }
    }
}
