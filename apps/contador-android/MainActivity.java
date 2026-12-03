package io.github.rafaeltakahashipixel.contador;

import android.app.Activity;
import android.content.SharedPreferences;
import android.content.res.ColorStateList;
import android.graphics.Color;
import android.graphics.Typeface;
import android.os.Bundle;
import android.view.Gravity;
import android.view.View;
import android.widget.Button;
import android.widget.LinearLayout;
import android.widget.TextView;
import java.math.BigInteger;

public class MainActivity extends Activity {
    private static final int BACKGROUND = Color.rgb(16, 28, 48);
    private static final int FOREGROUND = Color.rgb(244, 247, 255);
    private SharedPreferences preferences;
    private BigInteger count;
    private TextView total;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        preferences = getSharedPreferences("contador", MODE_PRIVATE);
        count = new BigInteger(preferences.getString("total", "0"));
        getWindow().setStatusBarColor(BACKGROUND);
        getWindow().setNavigationBarColor(BACKGROUND);

        LinearLayout screen = new LinearLayout(this);
        screen.setOrientation(LinearLayout.VERTICAL);
        screen.setGravity(Gravity.CENTER);
        screen.setBackgroundColor(BACKGROUND);
        int padding = dp(24);
        screen.setPadding(padding, padding, padding, padding);

        TextView heading = new TextView(this);
        heading.setText("Contador");
        heading.setTextSize(24);
        heading.setTextColor(FOREGROUND);
        if (android.os.Build.VERSION.SDK_INT >= 28) heading.setAccessibilityHeading(true);
        screen.addView(heading);

        total = new TextView(this);
        total.setTextColor(FOREGROUND);
        total.setTextSize(72);
        total.setGravity(Gravity.CENTER);
        total.setTypeface(Typeface.DEFAULT_BOLD);
        total.setAccessibilityLiveRegion(View.ACCESSIBILITY_LIVE_REGION_POLITE);
        total.setText(count.toString());
        screen.addView(total);

        Button increment = new Button(this);
        increment.setText("+1");
        increment.setContentDescription("Somar 1");
        increment.setTextColor(BACKGROUND);
        increment.setTextSize(28);
        increment.setBackgroundTintList(ColorStateList.valueOf(Color.rgb(149, 243, 203)));
        increment.setOnClickListener(view -> update(count.add(BigInteger.ONE)));
        screen.addView(increment, new LinearLayout.LayoutParams(-1, dp(76)));

        Button reset = new Button(this);
        reset.setText("Zerar");
        reset.setAllCaps(false);
        reset.setTextColor(FOREGROUND);
        reset.setBackgroundTintList(ColorStateList.valueOf(Color.rgb(39, 57, 80)));
        reset.setOnClickListener(view -> update(BigInteger.ZERO));
        screen.addView(reset, new LinearLayout.LayoutParams(-1, dp(56)));
        setContentView(screen);
    }

    private void update(BigInteger value) {
        count = value;
        total.setText(value.toString());
        preferences.edit().putString("total", value.toString()).apply();
    }

    private int dp(int value) {
        return Math.round(value * getResources().getDisplayMetrics().density);
    }
}