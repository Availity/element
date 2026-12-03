import{j as o}from"./iframe-_h4UCIgr.js";import{C as p}from"./RadioGroup-C20vneBs.js";import{B as m}from"./index-D-yUpN2g.js";import{P as l}from"./index-DwFE963i.js";import{T as n}from"./index-DEiZajU4.js";import{c as e,d as i}from"./index-D6VynLpM.js";import{G as d}from"./index-ByWVzfB6.js";import{R as u,a as c}from"./Types-KT_38BI3.js";import{u as b,F as f}from"./index.esm-jib6r7fC.js";import"./preload-helper-PPVm8Dsz.js";import"./FormControl-BQ6__mW5.js";import"./utils-DoM3o7-Q.js";import"./useFormControl-DO8Twx-8.js";import"./generateUtilityClass-BtcU_pBl.js";import"./generateUtilityClasses-DDbjFgb8.js";import"./isMuiElement-BQmmrQBM.js";import"./styled-DZbfOPv9.js";import"./IconButton-Dw_BmK3O.js";import"./memoTheme-BD6Yn4VQ.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./ButtonBase-DL3Kve9w.js";import"./useTimeout-BdgxDSP8.js";import"./TransitionGroupContext-DlfeGn8z.js";import"./useForkRef-2QeDU_dE.js";import"./useEventCallback-CU7DVWsw.js";import"./isFocusVisible-B8k4qzLc.js";import"./CircularProgress-Dv7A-qUx.js";import"./Tooltip-C7-F6_H2.js";import"./useTheme-CBpG4Gx9.js";import"./useSlot-D9D4tPR_.js";import"./mergeSlotProps-tY6kx6fR.js";import"./useControlled-CcrEast9.js";import"./getReactElementRef-DK_0n32d.js";import"./Portal-qbAv1iFA.js";import"./utils-DZI2lf7B.js";import"./ownerDocument-DW-IO8s5.js";import"./useSlotProps-B2rNVdN1.js";import"./Button-DCmWI0DZ.js";import"./Paper-Cgz6UfOU.js";import"./Typography-Bahmrjwa.js";import"./index-MVgG_W0q.js";import"./index-Bgy1MwaD.js";import"./faCircleArrowRight-B9UHrVR2.js";import"./faUser-BPZKYm75.js";import"./SvgIcon-Dk_gpPxC.js";import"./faCheck-1iOl5y2I.js";import"./FormLabel-Cf6d0mXG.js";import"./formControlState-Dq1zat_P.js";import"./Select-ihIxzxE0.js";import"./SelectFocusSourceContext-D09jXkxa.js";import"./Popover-DxvAPaXN.js";import"./getActiveElement-CvEHRBc8.js";import"./mergeSlotProps-DOybaUUv.js";import"./debounce-Be36O1Ab.js";import"./Modal-JOn6X412.js";import"./createChainedFunction-BO_9K8Jh.js";import"./contains-DSD8CO72.js";import"./Backdrop-1W2d4H_3.js";import"./Fade-Q9408SFh.js";import"./List-BSIjM6yE.js";import"./createSvgIcon-CwizsPk9.js";import"./OutlinedInput-BZWAAId9.js";import"./FormHelperText-vymuTF-R.js";import"./FormControlLabel-BPvSAD3q.js";import"./Switch-BOMpNOgC.js";import"./SwitchBase-D9P-EiZF.js";import"./Radio-BUJub7n3.js";import"./RadioGroup-2GeVnAlH.js";import"./FormGroup-c7cTvNXd.js";import"./Stack-BtGw86or.js";import"./styled-DQCR9wc6.js";import"./Box-CxCfH9qQ.js";import"./Divider-BGuQ5Jd7.js";import"./dividerClasses-qU9lkgJy.js";import"./Grid-CDmw0e0k.js";import"./Container-Dfv_4Z8E.js";const zo={title:"Form Components/Controlled Form/ControlledRadioGroup",component:p,tags:["autodocs"],argTypes:{...c,...u,required:{table:{category:"Input Props"}}},parameters:{controls:{exclude:["max","maxLength","min","minLength","pattern","validate"]}}},t={render:a=>{const r=b();return o.jsx(f,{...r,children:o.jsxs("form",{onSubmit:r.handleSubmit(s=>s),children:[o.jsxs(p,{...a,children:[o.jsx(e,{control:o.jsx(i,{}),label:"N/A",value:"N/A"}),o.jsx(e,{control:o.jsx(i,{}),label:"Yes",value:"Yes"}),o.jsx(e,{control:o.jsx(i,{}),label:"No",value:"No"})]}),o.jsxs(d,{container:!0,direction:"row",justifyContent:"space-between",marginTop:1,children:[o.jsx(m,{disabled:!r?.formState?.isSubmitSuccessful,children:"Reset",color:"secondary",onClick:()=>r.reset()}),o.jsx(m,{type:"submit",disabled:r?.formState?.isSubmitSuccessful,children:"Submit"})]}),r?.formState?.isSubmitSuccessful?o.jsxs(l,{sx:{padding:"1.5rem",marginTop:"1.5rem"},children:[o.jsx(n,{variant:"h2",children:"Submitted Values"}),o.jsx("pre",{"data-testid":"result",children:JSON.stringify(r.getValues(),null,2)})]}):null]})})},args:{name:"controlledRadioGroup",label:"Radio Group"}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  render: (args: ControlledRadioGroupProps) => {
    const methods = useForm();
    return <FormProvider {...methods}>
        <form onSubmit={methods.handleSubmit(data => data)}>
          <ControlledRadioGroup {...args}>
            <FormControlLabel control={<Radio />} label="N/A" value="N/A" />
            <FormControlLabel control={<Radio />} label="Yes" value="Yes" />
            <FormControlLabel control={<Radio />} label="No" value="No" />
          </ControlledRadioGroup>
          <Grid container direction="row" justifyContent="space-between" marginTop={1}>
            <Button disabled={!methods?.formState?.isSubmitSuccessful} children="Reset" color="secondary" onClick={() => methods.reset()} />
            <Button type="submit" disabled={methods?.formState?.isSubmitSuccessful} children="Submit" />
          </Grid>
          {methods?.formState?.isSubmitSuccessful ? <Paper sx={{
          padding: '1.5rem',
          marginTop: '1.5rem'
        }}>
              <Typography variant="h2">Submitted Values</Typography>
              <pre data-testid="result">{JSON.stringify(methods.getValues(), null, 2)}</pre>
            </Paper> : null}
        </form>
      </FormProvider>;
  },
  args: {
    name: 'controlledRadioGroup',
    label: 'Radio Group'
  }
}`,...t.parameters?.docs?.source}}};const Eo=["_ControlledRadioGroup"];export{t as _ControlledRadioGroup,Eo as __namedExportsOrder,zo as default};
