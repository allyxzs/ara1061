.PHONY: build test demo grafico serve assets check clean
build:
	./bin/ara1061 --version
test:
	node --test tests/*.test.ts
demo:
	./bin/ara1061 demo
grafico:
	./bin/ara1061 grafico assets/grafico.svg
serve:
	./bin/ara1061 serve
assets:
	python3 tools/make_assets.py
check: test
	./bin/ara1061 grafico /tmp/ara1061-grafico-check.svg
	diff assets/grafico.svg /tmp/ara1061-grafico-check.svg
	./bin/ara1061 demo > /dev/null
	./bin/ara1061 compare exemplo/trajeto.json > /dev/null
clean:
	rm -rf node_modules dist __pycache__ tools/__pycache__
